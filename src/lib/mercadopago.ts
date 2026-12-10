import { MercadoPagoConfig, PreApproval, Payment } from 'mercadopago';

// O token é obrigatório: sem ele, assinaturas e Pix não funcionam.
// A inicialização é preguiçosa: o erro por falta de token só aparece
// no PRIMEIRO USO (em runtime), nunca no import — senão o `next build`
// quebra ao coletar os dados das páginas num ambiente sem .env.local.
// Quando falta, o erro é claro e explícito em vez de um console.warn
// seguido de chamadas à API do Mercado Pago com token vazio.
function getAccessToken(): string {
  const accessToken = process.env.MERCADOPAGO_ACCESS_TOKEN || ''
  if (!accessToken) {
    throw new Error(
      'MERCADOPAGO_ACCESS_TOKEN não configurado. Assinaturas e Pix não funcionam sem ele (veja .env.example).',
    )
  }
  return accessToken
}

let _config: MercadoPagoConfig | null = null
function getConfig(): MercadoPagoConfig {
  if (!_config) {
    _config = new MercadoPagoConfig({
      accessToken: getAccessToken(),
      options: { timeout: 5000 },
    })
  }
  return _config
}

function lazy<T extends object>(factory: () => T): T {
  return new Proxy({} as T, {
    get(_target, prop) {
      const instance = factory()
      const value = (instance as unknown as Record<string | symbol, unknown>)[
        prop
      ]
      return typeof value === 'function'
        ? (value as (...args: unknown[]) => unknown).bind(instance)
        : value
    },
  })
}

export const mpClient = lazy<MercadoPagoConfig>(getConfig)
export const preApproval = lazy<PreApproval>(() => new PreApproval(getConfig()))
export const payment = lazy<Payment>(() => new Payment(getConfig()))
