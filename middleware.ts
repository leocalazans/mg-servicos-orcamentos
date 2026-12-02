const REALM = 'MG Servicos Gerais'

const textResponse = (body: string, status: number, extraHeaders: Record<string, string> = {}) =>
  new Response(body, {
    status,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store',
      ...extraHeaders,
    },
  })

/**
 * Autenticação básica (HTTP Basic Auth) executada na borda da Vercel.
 *
 * Defina as variáveis de ambiente na Vercel (Production e Preview):
 *   BASIC_AUTH_USER=seu-usuario
 *   BASIC_AUTH_PASSWORD=sua-senha
 *
 * Sem essas variáveis o site responde 503 para não ficar aberto por engano.
 */
export const config = {
  matcher: ['/((?!_vercel).*)'],
}

export default function middleware(request: Request) {
  const expectedUser = process.env.BASIC_AUTH_USER
  const expectedPassword = process.env.BASIC_AUTH_PASSWORD

  if (!expectedUser || !expectedPassword) {
    return textResponse(
      'Autenticação não configurada. Defina BASIC_AUTH_USER e BASIC_AUTH_PASSWORD nas variáveis de ambiente da Vercel.',
      503,
    )
  }

  const header = request.headers.get('authorization') ?? ''
  if (header.startsWith('Basic ')) {
    try {
      const decoded = atob(header.slice(6).trim())
      const separator = decoded.indexOf(':')
      if (separator > -1) {
        const user = decoded.slice(0, separator)
        const password = decoded.slice(separator + 1)
        if (user === expectedUser && password === expectedPassword) {
          return
        }
      }
    } catch {
      // Cabeçalho inválido: segue para o desafio de autenticação.
    }
  }

  return textResponse('Acesso restrito.', 401, {
    'WWW-Authenticate': `Basic realm="${REALM}", charset="UTF-8"`,
  })
}
