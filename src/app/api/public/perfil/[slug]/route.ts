import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabaseAdmin';
import {
  defaultWorkingHours,
  defaultVacationMode,
  defaultTechniques,
} from '@/lib/api';

export const dynamic = 'force-dynamic';

/**
 * Perfil público de um estúdio por slug — usado pela página de
 * agendamento (/s/[slug]), que é acessada por clientes anônimos.
 *
 * NÃO abre nenhuma policy pública no banco: a leitura é feita no
 * servidor com a service role e devolve SOMENTE os campos públicos
 * (id, slug, nome, logo/avatar e tema) + as configurações de
 * atendimento (horários, férias, técnicas). Nenhum dado interno
 * (email, preços, status de assinatura, role) sai daqui.
 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  try {
    const { slug } = await params;
    if (!slug) {
      return NextResponse.json(
        { error: 'Slug não informado.' },
        { status: 400 },
      );
    }

    const { data: perfil, error } = await supabaseAdmin
      .from('perfis')
      .select('id, slug, nome_exibicao')
      .ilike('slug', slug)
      .maybeSingle();

    if (error) {
      console.error('[Public Perfil] Erro ao buscar perfil:', error);
      return NextResponse.json(
        { error: 'Falha ao carregar o estúdio.' },
        { status: 500 },
      );
    }

    if (!perfil) {
      return NextResponse.json(
        { error: 'Estúdio não encontrado.' },
        { status: 404 },
      );
    }

    // Extras do perfil (tema, logo, avatar, endereço) e configurações
    // de atendimento vivem em `configuracoes` — lidas no servidor.
    const { data: configs } = await supabaseAdmin
      .from('configuracoes')
      .select('nome, valor')
      .eq('user_id', perfil.id)
      .in('nome', [
        'PERFIL_EXTRAS',
        'WORKING_HOURS',
        'VACATION_MODE',
        'TECHNIQUES',
      ]);

    const byName = new Map(
      (configs || []).map((c: { nome: string; valor: string }) => [
        c.nome,
        c.valor,
      ]),
    );

    const parseJson = <T,>(raw: string | undefined, fallback: T): T => {
      if (!raw) return fallback;
      try {
        return JSON.parse(raw) as T;
      } catch {
        return fallback;
      }
    };

    const extras = parseJson<Record<string, string>>(
      byName.get('PERFIL_EXTRAS'),
      {},
    );

    return NextResponse.json({
      perfil: {
        id: perfil.id,
        slug: perfil.slug,
        nome_exibicao: perfil.nome_exibicao,
        logo_url: extras.logo_url || '',
        avatar_url: extras.avatar_url || '',
        theme: extras.theme || 'dark',
        studioAddress: extras.studioAddress || '',
      },
      workingHours: parseJson(byName.get('WORKING_HOURS'), defaultWorkingHours),
      vacationMode: parseJson(byName.get('VACATION_MODE'), defaultVacationMode),
      techniques: parseJson<string[]>(
        byName.get('TECHNIQUES'),
        defaultTechniques,
      ),
    });
  } catch (err) {
    console.error('[Public Perfil] Erro inesperado:', err);
    return NextResponse.json(
      { error: 'Falha ao carregar o estúdio.' },
      { status: 500 },
    );
  }
}
