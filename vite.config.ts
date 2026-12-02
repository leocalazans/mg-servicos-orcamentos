import type { IncomingMessage, ServerResponse } from 'node:http'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv, type Plugin } from 'vite'

const REALM = 'MG Servicos Gerais'

function credentialsFrom(header: string | undefined) {
  if (!header?.startsWith('Basic ')) return null
  try {
    const decoded = Buffer.from(header.slice(6).trim(), 'base64').toString('utf8')
    const separator = decoded.indexOf(':')
    if (separator < 0) return null
    return {
      user: decoded.slice(0, separator),
      password: decoded.slice(separator + 1),
    }
  } catch {
    return null
  }
}

/**
 * Reproduz localmente a mesma autenticação básica aplicada pela Vercel
 * em `middleware.ts`. Fica desativada enquanto BASIC_AUTH_USER e
 * BASIC_AUTH_PASSWORD não estiverem definidos em `.env.local`.
 */
function basicAuthPlugin(env: Record<string, string>): Plugin {
  const expectedUser = env.BASIC_AUTH_USER
  const expectedPassword = env.BASIC_AUTH_PASSWORD

  const guard = (req: IncomingMessage, res: ServerResponse, next: (err?: unknown) => void) => {
    if (!expectedUser || !expectedPassword) return next()

    const provided = credentialsFrom(req.headers.authorization)
    if (provided?.user === expectedUser && provided.password === expectedPassword) {
      return next()
    }

    res.statusCode = 401
    res.setHeader('WWW-Authenticate', `Basic realm="${REALM}", charset="UTF-8"`)
    res.setHeader('Content-Type', 'text/plain; charset=utf-8')
    res.setHeader('Cache-Control', 'no-store')
    res.end('Acesso restrito.')
  }

  return {
    name: 'mg-basic-auth',
    configureServer(server) {
      server.middlewares.use(guard)
    },
    configurePreviewServer(server) {
      server.middlewares.use(guard)
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react(), tailwindcss(), basicAuthPlugin(env)],
    envPrefix: ['VITE_', 'OPENROUTER_'],
  }
})
