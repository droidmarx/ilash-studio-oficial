import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabaseAdmin';
import { notifyAppointmentChange } from '@/app/actions/notifications';

export const dynamic = 'force-dynamic';

const TIPOS_VALIDOS = ['Aplicação', 'Manutenção', 'Remoção'];

/**
 * Agendamento público (cliente anônima, sem login) — usado pela página
 * /s/[slug]. A inserção é feita no servidor com a service role, com o
 * user_id do estúdio dono do slug. A service key NUNCA sai do servidor:
 * o navegador só fala com esta rota, que valida tudo antes de inserir.
 *
 * NÃO depende de nenhuma policy pública de INSERT em `agendamentos` —
 * o RLS continua exigindo auth.uid() = user_id para inserts diretos.
 */
export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return NextResponse.json(
        { error: 'Dados do agendamento inválidos.' },
        { status: 400 },
      );
    }

    const slug = String(body.slug || '').trim();
    const nome = String(body.nome || '').trim();
    const whatsapp = String(body.whatsapp || '').replace(/\D/g, '');
    const servico = String(body.servico || '').trim();
    const tipo = String(body.tipo || '').trim();
    const data = String(body.data || '').trim();
    const observacoes = String(body.observacoes || '').trim();
    const aniversario = String(body.aniversario || '').trim();
    const anamnese =
      body.anamnese && typeof body.anamnese === 'object' ? body.anamnese : null;

    if (!slug) {
      return NextResponse.json(
        { error: 'Estúdio não informado.' },
        { status: 400 },
      );
    }
    if (nome.length < 2) {
      return NextResponse.json(
        { error: 'Informe seu nome completo.' },
        { status: 400 },
      );
    }
    if (whatsapp.length < 10) {
      return NextResponse.json(
        { error: 'Informe um WhatsApp válido com DDD.' },
        { status: 400 },
      );
    }
    if (!servico) {
      return NextResponse.json(
        { error: 'Escolha a técnica desejada.' },
        { status: 400 },
      );
    }
    if (!TIPOS_VALIDOS.includes(tipo)) {
      return NextResponse.json(
        { error: 'Tipo de procedimento inválido.' },
        { status: 400 },
      );
    }
    const parsedDate = new Date(data);
    if (!data || Number.isNaN(parsedDate.getTime())) {
      return NextResponse.json(
        { error: 'Escolha uma data e um horário válidos.' },
        { status: 400 },
      );
    }
    if (parsedDate.getTime() < Date.now() - 60_000) {
      return NextResponse.json(
        { error: 'Escolha uma data e um horário no futuro.' },
        { status: 400 },
      );
    }
    if (!anamnese || typeof anamnese.cpf !== 'string' || !anamnese.cpf.trim()) {
      return NextResponse.json(
        { error: 'Preencha a ficha de anamnese (CPF obrigatório).' },
        { status: 400 },
      );
    }

    // Estúdio dono do slug (service role — sem expor nada ao cliente).
    const { data: perfil, error: perfilError } = await supabaseAdmin
      .from('perfis')
      .select('id, slug, nome_exibicao')
      .ilike('slug', slug)
      .maybeSingle();

    if (perfilError) {
      console.error('[Public Agendar] Erro ao buscar perfil:', perfilError);
      return NextResponse.json(
        { error: 'Falha ao confirmar o agendamento. Tente novamente.' },
        { status: 500 },
      );
    }
    if (!perfil) {
      return NextResponse.json(
        { error: 'Estúdio não encontrado.' },
        { status: 404 },
      );
    }

    // Evita reserva duplicada do mesmo horário (duplo clique, reenvio).
    const { data: existente } = await supabaseAdmin
      .from('agendamentos')
      .select('id')
      .eq('user_id', perfil.id)
      .eq('data', data)
      .maybeSingle();

    if (existente) {
      return NextResponse.json(
        { error: 'Este horário já foi reservado. Escolha outro horário.' },
        { status: 409 },
      );
    }

    const { data: inserted, error: insertError } = await supabaseAdmin
      .from('agendamentos')
      .insert({
        user_id: perfil.id,
        nome,
        whatsapp,
        servico,
        tipo,
        data,
        observacoes: observacoes || `Agendamento via link: ${perfil.slug}`,
        aniversario: aniversario || null,
        anamnese,
        confirmado: false,
      })
      .select()
      .single();

    if (insertError || !inserted) {
      console.error('[Public Agendar] Erro ao inserir agendamento:', insertError);
      return NextResponse.json(
        { error: 'Não foi possível concluir o agendamento. Tente novamente.' },
        { status: 500 },
      );
    }

    // Notifica o estúdio no Telegram (best-effort: não falha o agendamento).
    try {
      await notifyAppointmentChange(
        {
          id: inserted.id,
          nome: inserted.nome,
          data: inserted.data,
          servico: inserted.servico,
          tipo: inserted.tipo,
          whatsapp: inserted.whatsapp,
          confirmado: inserted.confirmado,
          anamnese: inserted.anamnese,
          observacoes: inserted.observacoes,
        },
        'Novo',
        perfil.id,
      );
    } catch (notifyError) {
      console.error(
        '[Public Agendar] Falha ao notificar o estúdio (agendamento salvo):',
        notifyError,
      );
    }

    return NextResponse.json({ ok: true, id: inserted.id });
  } catch (err) {
    console.error('[Public Agendar] Erro inesperado:', err);
    return NextResponse.json(
      { error: 'Não foi possível concluir o agendamento. Tente novamente.' },
      { status: 500 },
    );
  }
}
