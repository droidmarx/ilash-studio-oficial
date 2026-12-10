
import { NextResponse } from 'next/server';
import { getTelegramToken } from '@/lib/api';
import { supabaseAdmin } from '@/lib/supabaseAdmin';
import {
  parseISO,
  parse,
  isValid,
  isSameDay,
  format,
  isSameMonth,
  startOfWeek,
  endOfWeek,
  isWithinInterval,
  addMonths
} from 'date-fns';
import { toZonedTime } from 'date-fns-tz';
import { ptBR } from 'date-fns/locale';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  // Validação do segredo do webhook: o Telegram envia o header
  // X-Telegram-Bot-Api-Secret-Token quando o webhook foi registrado
  // com secret_token (ver setTelegramWebhook). Sem o segredo
  // configurado, aceitamos sem validar (compatibilidade) e avisamos
  // no log — configure TELEGRAM_WEBHOOK_SECRET na Vercel e registre
  // o webhook novamente com o segredo.
  const webhookSecret = process.env.TELEGRAM_WEBHOOK_SECRET;
  if (webhookSecret) {
    const provided = request.headers.get('x-telegram-bot-api-secret-token');
    if (!provided || provided !== webhookSecret) {
      return NextResponse.json({ ok: false }, { status: 403 });
    }
  } else {
    console.warn('[Telegram Webhook] TELEGRAM_WEBHOOK_SECRET não configurado — updates aceitos sem validação de segredo.');
  }

  try {
    const body = await request.json();
    
    if (!body.message || !body.message.text) {
      return NextResponse.json({ ok: true });
    }

    const chatId = body.message.chat.id.toString();
    const text = body.message.text.toLowerCase();

    // Comando de diagnóstico universal (independente de cadastro)
    if (text === '/chatid' || text === '/myid') {
      const bt = await getTelegramToken();
      if (bt) {
        await fetch(`https://api.telegram.org/bot${bt}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: chatId,
            text: `🔎 <b>Seu Chat ID é:</b>\n\n<code>${chatId}</code>\n\nCopie este número exato e cole na lista de destinatários nas configurações do seu painel!`,
            parse_mode: 'HTML',
          }),
        });
      }
      return NextResponse.json({ ok: true });
    }

    // 1. Identifica o userId baseado no chat_id cadastrado em configuracoes ignorando RLS
    const { data: configData, error: configError } = await supabaseAdmin
      .from('configuracoes')
      .select('user_id')
      .eq('valor', chatId)
      .limit(1)
      .maybeSingle();

    if (!configData || configError) {
      console.warn('[Telegram Webhook] Chat ID não identificado:', chatId);
      
      const bt = await getTelegramToken();
      if (bt) {
        await fetch(`https://api.telegram.org/bot${bt}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: chatId,
            text: `❌ <b>Acesso Negado</b>\n\nO Chat ID <code>${chatId}</code> não está registrado no sistema.\n\nPor favor, acesse seu painel administrativo do I Lash Studio, vá em Configurações, adicione este ID na lista de destinatários e <b>clique em Salvar</b> antes de usar os comandos.`,
            parse_mode: 'HTML',
          }),
        });
      }
      return NextResponse.json({ ok: true });
    }

    const userId = configData.user_id;

    // 2. Busca o token global do bot
    const botToken = await getTelegramToken();

    if (!botToken) {
      console.error('[Telegram Webhook] Bot Token global não configurado');
      return NextResponse.json({ ok: true });
    }


    // Define mapper para manter a compatibilidade
    const mapToClient = (db: any) => ({
      id: db.id,
      nome: db.nome,
      data: db.data,
      servico: db.servico,
      tipo: db.tipo,
      valor: db.valor,
      valorAplicacao: db.valor_aplicacao,
      valorManutencao: db.valor_manutencao,
      valorRemocao: db.valor_remocao,
      whatsapp: db.whatsapp,
      observacoes: db.observacoes,
      aniversario: db.aniversario,
      isUnifiedValue: db.is_unified_value,
      unifiedValue: db.unified_value,
      confirmado: db.confirmado,
      reminderSent: db.reminder_sent,
      anamnese: db.anamnese,
      servicosAdicionais: db.servicos_adicionais
    });

    const { data: clientsData } = await supabaseAdmin.from('agendamentos').select('*').eq('user_id', userId).order('data', { ascending: true });
    const clients = clientsData ? clientsData.map(mapToClient) : [];

    const nowBrasilia = toZonedTime(new Date(), 'America/Sao_Paulo');

    let responseMessage = "";

    const parseValue = (val?: string) => {
      if (!val) return 0;
      return parseFloat(val.replace(/[^\d,.-]/g, "").replace(".", "").replace(",", ".")) || 0;
    };

    const getStatusLabel = (confirmed?: boolean) => 
      confirmed === false ? "⏳ <b>(Pendente)</b>" : "✅ <b>(Confirmado)</b>";

    // LÓGICA 1: /command1 ou /start (Agenda de HOJE)
    if (text.startsWith('/command1') || text.startsWith('/start')) {
      const todayAppointments = clients.filter(client => {
        try {
          const appDate = client.data.includes('T') ? parseISO(client.data) : parse(client.data, 'dd/MM/yyyy HH:mm', new Date());
          return isValid(appDate) && isSameDay(appDate, nowBrasilia);
        } catch { return false; }
      }).sort((a, b) => {
        const da = a.data.includes('T') ? parseISO(a.data) : parse(a.data, 'dd/MM/yyyy HH:mm', new Date());
        const db = b.data.includes('T') ? parseISO(b.data) : parse(b.data, 'dd/MM/yyyy HH:mm', new Date());
        return da.getTime() - db.getTime();
      });

      if (todayAppointments.length > 0) {
        const total = todayAppointments.reduce((acc, curr) => acc + parseValue(curr.valor), 0);
        responseMessage = `✨ <b>Agenda VIP - Hoje (${format(nowBrasilia, 'dd/MM')})</b> ✨\n\n` +
          todayAppointments.map(app => {
            const time = format(app.data.includes('T') ? parseISO(app.data) : parse(app.data, 'dd/MM/yyyy HH:mm', new Date()), 'HH:mm');
            const status = getStatusLabel(app.confirmado);
            return `${status}\n⏰ <b>${time}</b> - ${app.nome}\n🎨 ${app.servico}\n💰 R$ ${app.valor || '0,00'}`;
          }).join('\n\n') +
          `\n\n━━━━━━━━━━━━━━━\n💰 <b>TOTAL HOJE: R$ ${total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</b>\n\n🚀 <i>Gerenciado via I Lash Studio</i>`;
      } else {
        responseMessage = `✨ <b>Olá!</b> ✨\n\nVocê não tem agendamentos para hoje (${format(nowBrasilia, 'dd/MM')}).`;
      }
    } 
    // LÓGICA 2: /command2 (Agenda do MÊS ATUAL)
    else if (text.startsWith('/command2')) {
      const monthAppointments = clients.filter(client => {
        try {
          const appDate = client.data.includes('T') ? parseISO(client.data) : parse(client.data, 'dd/MM/yyyy HH:mm', new Date());
          return isValid(appDate) && isSameMonth(appDate, nowBrasilia);
        } catch { return false; }
      }).sort((a, b) => {
        const da = a.data.includes('T') ? parseISO(a.data) : parse(a.data, 'dd/MM/yyyy HH:mm', new Date());
        const db = b.data.includes('T') ? parseISO(b.data) : parse(b.data, 'dd/MM/yyyy HH:mm', new Date());
        return da.getTime() - db.getTime();
      });

      if (monthAppointments.length > 0) {
        const total = monthAppointments.reduce((acc, curr) => acc + parseValue(curr.valor), 0);
        const monthName = format(nowBrasilia, 'MMMM', { locale: ptBR });
        responseMessage = `✨ <b>Agenda VIP - ${monthName}</b> ✨\n\n` +
          monthAppointments.map(app => {
            const date = app.data.includes('T') ? parseISO(app.data) : parse(app.data, 'dd/MM/yyyy HH:mm', new Date());
            const dateStr = format(date, 'dd/MM (EEE)', { locale: ptBR });
            const time = format(date, 'HH:mm');
            const status = getStatusLabel(app.confirmado);
            return `${status}\n📅 <b>${dateStr} às ${time}</b>\n👤 ${app.nome}\n🎨 ${app.servico}\n💰 R$ ${app.valor || '0,00'}`;
          }).join('\n\n') +
          `\n\n━━━━━━━━━━━━━━━\n💰 <b>TOTAL MÊS: R$ ${total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</b>`;
      } else {
        responseMessage = `✨ <b>Olá!</b> ✨\n\nNão há agendamentos para o mês de ${format(nowBrasilia, 'MMMM', { locale: ptBR })}.`;
      }
    }
    // LÓGICA 3: /command3 (Agenda da SEMANA - Domingo a Sábado)
    else if (text.startsWith('/command3')) {
      const weekStart = startOfWeek(nowBrasilia, { weekStartsOn: 0 });
      const weekEnd = endOfWeek(nowBrasilia, { weekStartsOn: 0 });
      
      const weekAppointments = clients.filter(client => {
        try {
          const appDate = client.data.includes('T') ? parseISO(client.data) : parse(client.data, 'dd/MM/yyyy HH:mm', new Date());
          return isValid(appDate) && isWithinInterval(appDate, { start: weekStart, end: weekEnd });
        } catch { return false; }
      }).sort((a, b) => {
        const da = a.data.includes('T') ? parseISO(a.data) : parse(a.data, 'dd/MM/yyyy HH:mm', new Date());
        const db = b.data.includes('T') ? parseISO(b.data) : parse(b.data, 'dd/MM/yyyy HH:mm', new Date());
        return da.getTime() - db.getTime();
      });

      if (weekAppointments.length > 0) {
        const total = weekAppointments.reduce((acc, curr) => acc + parseValue(curr.valor), 0);
        responseMessage = `✨ <b>Agenda VIP - Esta Semana</b> ✨\n\n` +
          weekAppointments.map(app => {
            const date = app.data.includes('T') ? parseISO(app.data) : parse(app.data, 'dd/MM/yyyy HH:mm', new Date());
            const dateStr = format(date, 'dd/MM (EEE)', { locale: ptBR });
            const time = format(date, 'HH:mm');
            const status = getStatusLabel(app.confirmado);
            return `${status}\n📅 <b>${dateStr} às ${time}</b>\n👤 ${app.nome}\n🎨 ${app.servico}\n💰 R$ ${app.valor || '0,00'}`;
          }).join('\n\n') +
          `\n\n━━━━━━━━━━━━━━━\n💰 <b>TOTAL SEMANA: R$ ${total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</b>`;
      } else {
        responseMessage = `✨ <b>Olá!</b> ✨\n\nNão há agendamentos para esta semana (domingo a sábado).`;
      }
    }
    // LÓGICA 4: /command4 (Agenda do PRÓXIMO MÊS)
    else if (text.startsWith('/command4')) {
      const nextMonth = addMonths(nowBrasilia, 1);
      const nextMonthAppointments = clients.filter(client => {
        try {
          const appDate = client.data.includes('T') ? parseISO(client.data) : parse(client.data, 'dd/MM/yyyy HH:mm', new Date());
          return isValid(appDate) && isSameMonth(appDate, nextMonth);
        } catch { return false; }
      }).sort((a, b) => {
        const da = a.data.includes('T') ? parseISO(a.data) : parse(a.data, 'dd/MM/yyyy HH:mm', new Date());
        const db = b.data.includes('T') ? parseISO(b.data) : parse(b.data, 'dd/MM/yyyy HH:mm', new Date());
        return da.getTime() - db.getTime();
      });

      if (nextMonthAppointments.length > 0) {
        const total = nextMonthAppointments.reduce((acc, curr) => acc + parseValue(curr.valor), 0);
        const monthName = format(nextMonth, 'MMMM', { locale: ptBR });
        responseMessage = `✨ <b>Agenda VIP - ${monthName} (Próx. Mês)</b> ✨\n\n` +
          nextMonthAppointments.map(app => {
            const date = app.data.includes('T') ? parseISO(app.data) : parse(app.data, 'dd/MM/yyyy HH:mm', new Date());
            const dateStr = format(date, 'dd/MM (EEE)', { locale: ptBR });
            const time = format(date, 'HH:mm');
            const status = getStatusLabel(app.confirmado);
            return `${status}\n📅 <b>${dateStr} às ${time}</b>\n👤 ${app.nome}\n🎨 ${app.servico}\n💰 R$ ${app.valor || '0,00'}`;
          }).join('\n\n') +
          `\n\n━━━━━━━━━━━━━━━\n💰 <b>TOTAL PREVISTO: R$ ${total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</b>`;
      } else {
        responseMessage = `✨ <b>Olá!</b> ✨\n\nNão há agendamentos para o próximo mês (${format(nextMonth, 'MMMM', { locale: ptBR })}).`;
      }
    }
    // LÓGICA 5: /remove (Remover Chat ID)
    else if (text === '/remove' || text === '/remover') {
      const { error: deleteError } = await supabaseAdmin
        .from('configuracoes')
        .delete()
        .eq('user_id', userId)
        .eq('valor', chatId);

      if (deleteError) {
        console.error('[Telegram Webhook] Erro ao remover Chat ID:', deleteError);
        responseMessage = `❌ <b>Erro</b>\n\nHouve um problema ao remover seu Chat ID do sistema.\nErro técnico: ${deleteError.message}`;
      } else {
        responseMessage = `✅ <b>Sucesso!</b>\n\nSeu Chat ID (<code>${chatId}</code>) foi removido com sucesso de todos os destinatários no I Lash Studio.\n\nPara voltar a receber notificações, adicione seu ID novamente no painel administrativo.`;
      }
    }

    if (responseMessage) {
      await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: responseMessage,
          parse_mode: 'HTML',
        }),
      });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('[Telegram Webhook] Erro fatal:', error);
    return NextResponse.json({ ok: true });
  }
}
