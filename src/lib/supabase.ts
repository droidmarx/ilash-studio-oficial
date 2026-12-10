import { createClient, type SupabaseClient } from '@supabase/supabase-js'

// Cliente público do Supabase (anon key). A criação é preguiçosa:
// o erro por falta de variável só aparece no PRIMEIRO USO (em runtime),
// nunca no import — senão o `next build` quebra ao coletar os dados
// das páginas num ambiente sem .env.local. Sem as variáveis, o erro é
// claro e explícito em vez de um cliente "placeholder" que falha em
// silêncio depois.
function createSupabaseClient(): SupabaseClient {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      'Variáveis de ambiente obrigatórias ausentes: NEXT_PUBLIC_SUPABASE_URL e NEXT_PUBLIC_SUPABASE_ANON_KEY. Copie .env.example para .env.local e preencha os valores (veja o README).',
    )
  }

  return createClient(supabaseUrl, supabaseAnonKey)
}

let _client: SupabaseClient | null = null
function getClient(): SupabaseClient {
  if (!_client) _client = createSupabaseClient()
  return _client
}

export const supabase: SupabaseClient = new Proxy({} as SupabaseClient, {
  get(_target, prop) {
    const client = getClient()
    const value = (client as unknown as Record<string | symbol, unknown>)[prop]
    return typeof value === 'function'
      ? (value as (...args: unknown[]) => unknown).bind(client)
      : value
  },
})
