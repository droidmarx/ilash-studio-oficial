import { NextResponse } from 'next/server';
import { getTelegramToken, defaultTelegramSettings, defaultCustomMessages } from '@/lib/api';
import { addHours, subMinutes, addMinutes, parseISO, isWithinInterval, format, parse, isValid, subHours, isSameDay } from 'date-fns';
import { supabaseAdmin } from '@/lib/supabaseAdmin';
import { toZonedTime } from 'date-fns-tz';

export const dynamic = 'force-dynamic';

// Busca paginada (lotes de 1000): sem limite, a rota trazia as tabelas
// inteiras para a memória e degradava com o crescimento da base.
async function fetchAllPaginado(tabela: string): Promise<any[]> {
  const pageSize = 1000;
  const rows: any[] = [];
  let from = 0;
  for (;;) {
    const { data, error } = await supabaseAdmin
      .from(tabela)
      .select('*')
      .range(from, from + pageSize - 1);
    if (error) throw error;
    rows.push(...(data || []));
    if (!data || data.length < pageSize) break;
    from += pageSize;
  }
  return rows;
}

export async function GET(request: Request) {
  const authHeader = request.headers.get('authorization');
  const expectedToken = `Bearer ${process.env.CRON_SECRET}`;
  const logs: string[] = [];
  const timeZone = 'America/Sao_Paulo';

  if (!process.env.CRON_SECRET) {
    return NextResponse.json({ error: 'CRON_SECRET não configurado' }, { status: 500 });
  }

  if (authHeader !== expectedToken) {
    return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });
  }

  try {
    const startTime = new Date().toLocaleString("pt-BR", { timeZone });
    logs.push(`Iniciado em: ${startTime}`);

    const botToken = await getTelegramToken();
    if (!botToken) {
      throw new Error('Bot Token global não configurado');
    }

    const mapToClient = (db: any) => ({
      id: db.id,
      nome: db.nome,
      data: db.data,
      servico: db.servico,
      tipo: db.tipo,
      valor: db.valor,
      confirmado: db.confirmado,
      reminderSent: db.reminder_sent,
      user_id: db.user_id
    });

    let clientsData: any[];
    let allConfigs: any[];
    try {
      clientsData = await fetchAllPaginado('agendamentos');
      allConfigs = await fetchAllPaginado('configuracoes');
    } catch {
      throw new Error('Erro ao buscar clientes');
    }
    const allClients = clientsData.map(mapToClient);

    if (!allConfigs) throw new Error('Erro ao buscar configurações');

    const configsByUser = allConfigs.reduce((acc: any, curr: any) => {
      if (!acc[curr.user_id]) acc[curr.user_id] = [];
      acc[curr.user_id].push(curr);
      return acc;
    }, {});

    const nowBrasilia = toZonedTime(new Date(), timeZone);
    const todayStr = format(nowBrasilia, 'yyyy-MM-dd');
    const currentTimeStr = format(nowBrasilia, 'HH:mm');

    for (const userId in configsByUser) {
      const userConfigs = configsByUser[userId];
      const adminRecipients = userConfigs.filter((r: any) => 
        !['SYSTEM_TOKEN', 'SUMMARY_STATE', 'MAIN_API_URL', 'WEBHOOK_STATE', 'WORKING_HOURS', 'VACATION_MODE', 'TELEGRAM_CONFIG', 'TECHNIQUES', 'PERFIL', 'CUSTOM_MESSAGES'].includes(r.nome) && r.valor
      );

      if (adminRecipients.length === 0) continue;

      const rawTelegramConfig = userConfigs.find((r: any) => r.nome === 'TELEGRAM_CONFIG')?.valor;
      const telegramConfig = rawTelegramConfig ? JSON.parse(rawTelegramConfig) : defaultTelegramSettings;
      const userClients = allClients.filter(c => (c as any).user_id === userId);

      // Lógica de Resumo Diário
      if (telegramConfig.dailySummary) {
        const scheduledTime = telegramConfig.summaryTime || "08:00";
        const lastSentDate = userConfigs.find((r: any) => r.nome === 'SUMMARY_STATE')?.valor;
        
        // Verifica se já deu o horário e se ainda não foi enviado hoje
        if (currentTimeStr >= scheduledTime && lastSentDate !== todayStr) {
          const todayAppointments = userClients.filter(client => {
            try {
              const appDate = client.data.includes('T') ? parseISO(client.data) : parse(client.data, 'dd/MM/yyyy HH:mm', new Date());
              return isValid(appDate) && isSameDay(appDate, nowBrasilia);
            } catch { return false; }
          });

          let summaryMessage = todayAppointments.length > 0 
            ? `✨ <b>Bom dia! Agenda de Hoje</b> ✨\n\n` + todayAppointments.map(app => {
                const appDate = app.data.includes('T') ? parseISO(app.data) : parse(app.data, 'dd/MM/yyyy HH:mm', new Date());
                return `${app.confirmado === false ? "⏳ (Pendente)" : "✅ (Confirmado)"}\n⏰ ${format(appDate, 'HH:mm')} - ${app.nome}\n🎨 ${app.servico || 'Não informado'}\n`;
              }).join('\n') + `\n🚀 Tenha um ótimo dia de trabalho!`
            : `✨ <b>Bom dia!</b> ✨\n\nVocê não tem agendamentos para hoje.\n💖 Que tal aproveitar para organizar o studio?`;

          for (const admin of adminRecipients) {
            await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ chat_id: admin.valor, text: summaryMessage, parse_mode: 'HTML' }),
            });
          }
          await supabaseAdmin.from('configuracoes').upsert({ user_id: userId, nome: 'SUMMARY_STATE', valor: todayStr }, { onConflict: 'user_id, nome' });
        }
      }

      if (telegramConfig.reminder2h) {
        const targetTime = addHours(nowBrasilia, 2);
        const windowStart = subMinutes(targetTime, 10);
        const windowEnd = addMinutes(targetTime, 10);

        const upcoming = userClients.filter(c => {
          if (c.confirmado === false || c.reminderSent === true) return false;
          try {
            const appDate = c.data.includes('T') ? parseISO(c.data) : parse(c.data, 'dd/MM/yyyy HH:mm', new Date());
            return isValid(appDate) && isWithinInterval(appDate, { start: windowStart, end: windowEnd });
          } catch { return false; }
        });

        const rawCustomMsgs = userConfigs.find((r: any) => r.nome === 'CUSTOM_MESSAGES')?.valor;
        const customMsgs = rawCustomMsgs ? JSON.parse(rawCustomMsgs) : defaultCustomMessages;

        for (const app of upcoming) {
          let msg = customMsgs.telegramReminder;
          msg = msg.replace(/{{cliente}}/g, app.nome);
          msg = msg.replace(/{{hora}}/g, format(parseISO(app.data), 'HH:mm'));
          msg = msg.replace(/{{servico}}/g, app.servico || 'Não informado');

          for (const admin of adminRecipients) {
            await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ chat_id: admin.valor, text: msg, parse_mode: 'HTML' }),
            });
          }
          await supabaseAdmin.from('agendamentos').update({ reminder_sent: true }).eq('id', app.id);
        }
      }
    }

    await supabaseAdmin.from('cron_logs').insert({ status: 'success', logs: logs.join('\n') });
    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('[Cron] ERRO:', error);
    const botToken = await getTelegramToken();
    if (botToken) {
      await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: process.env.ADMIN_CHAT_ID, text: `⚠️ <b>ERRO NO CRON:</b> ${error.message}`, parse_mode: 'HTML' }),
      });
    }
    await supabaseAdmin.from('cron_logs').insert({ status: 'error', logs: error.message });
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 });
  }
}
