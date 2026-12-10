import { NextResponse } from 'next/server';
import { getTelegramToken } from '@/lib/api';
import { createClient } from '@supabase/supabase-js';

export const dynamic = 'force-dynamic';

/**
 * Status do bot do Telegram.
 * Exige sessão e NÃO expõe nenhuma parte do token (antes, qualquer
 * visitante via o prefixo do token sem autenticação).
 */
export async function GET(request: Request) {
  const authHeader = request.headers.get('authorization');
  if (!authHeader) {
    return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });
  }

  const sessionToken = authHeader.replace('Bearer ', '');
  const supabaseAuthClient = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || '',
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '',
  );
  const {
    data: { user },
    error: authError,
  } = await supabaseAuthClient.auth.getUser(sessionToken);

  if (authError || !user) {
    return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });
  }

  const token = await getTelegramToken();
  return NextResponse.json({
    status: 'ok',
    hasToken: !!token,
  });
}
