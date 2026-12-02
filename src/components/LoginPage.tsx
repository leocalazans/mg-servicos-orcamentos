import { useState, type FormEvent } from 'react'
import { supabase } from '../lib/supabase'

interface LoginPageProps {
  onSuccess: () => void
}

type Mode = 'signin' | 'signup'

function readableError(error: unknown): string {
  if (error && typeof error === 'object' && 'message' in error) {
    const message = String((error as { message: unknown }).message)
    // Traduções para os erros mais comuns do Supabase Auth.
    if (/invalid login credentials/i.test(message)) {
      return 'E-mail ou senha incorretos.'
    }
    if (/email not confirmed/i.test(message)) {
      return 'Confirme seu e-mail antes de entrar. Verifique sua caixa de entrada.'
    }
    if (/user already registered/i.test(message)) {
      return 'Já existe uma conta com esse e-mail. Tente entrar.'
    }
    if (/password should be at least/i.test(message)) {
      return 'A senha precisa ter pelo menos 6 caracteres.'
    }
    if (/email rate limit|over_email_send_rate_limit/i.test(message)) {
      return 'Muitas tentativas. Aguarde um pouco e tente novamente.'
    }
    return message
  }
  return 'Não foi possível autenticar. Tente novamente.'
}

export function LoginPage({ onSuccess }: LoginPageProps) {
  const [mode, setMode] = useState<Mode>('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [info, setInfo] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setError(null)
    setInfo(null)
    setLoading(true)

    try {
      if (mode === 'signin') {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        })
        if (signInError) throw signInError
        onSuccess()
        return
      }

      const { data, error: signUpError } = await supabase.auth.signUp({
        email: email.trim(),
        password,
      })
      if (signUpError) throw signUpError

      if (data.session) {
        onSuccess()
        return
      }

      // Supabase exige confirmação de e-mail antes de criar a sessão.
      setInfo(
        'Conta criada. Verifique seu e-mail para confirmar o cadastro e depois entre.',
      )
      setMode('signin')
    } catch (err) {
      setError(readableError(err))
    } finally {
      setLoading(false)
    }
  }

  const isSignUp = mode === 'signup'

  return (
    <section className="flex min-h-svh items-center justify-center bg-paper px-5 py-12">
      <div className="w-full max-w-md">
        <div className="rounded-2xl border border-line bg-cream p-7 shadow-card sm:p-9">
          <div className="border-l-4 border-orange pl-4">
            <p className="font-display text-sm font-semibold tracking-tight text-navy">
              MG Serviços Gerais
            </p>
            <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight text-navy">
              {isSignUp ? 'Criar conta' : 'Entrar'}
            </h1>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-muted">
            {isSignUp
              ? 'Crie sua conta para acessar e gerar orçamentos.'
              : 'Entre para acessar e gerar seus orçamentos.'}
          </p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            <div>
              <label htmlFor="login-email" className="label">
                E-mail
              </label>
              <input
                id="login-email"
                className="input"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="voce@email.com"
              />
            </div>

            <div>
              <label htmlFor="login-password" className="label">
                Senha
              </label>
              <input
                id="login-password"
                className="input"
                type="password"
                required
                minLength={6}
                autoComplete={isSignUp ? 'new-password' : 'current-password'}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="••••••••"
              />
              {isSignUp ? (
                <p className="mt-1 text-xs text-muted">Mínimo de 6 caracteres.</p>
              ) : null}
            </div>

            {error ? (
              <p role="alert" className="rounded-lg bg-danger-soft px-3 py-2 text-sm text-danger">
                {error}
              </p>
            ) : null}

            {info ? (
              <p role="status" className="rounded-lg bg-orange-soft px-3 py-2 text-sm text-ink">
                {info}
              </p>
            ) : null}

            <button type="submit" className="btn btn-primary h-12 w-full" disabled={loading}>
              {loading ? 'Aguarde…' : isSignUp ? 'Criar conta' : 'Entrar'}
            </button>
          </form>

          <button
            type="button"
            className="btn btn-quiet mt-3 w-full"
            disabled={loading}
            onClick={() => {
              setMode(isSignUp ? 'signin' : 'signup')
              setError(null)
              setInfo(null)
            }}
          >
            {isSignUp ? 'Já tenho conta' : 'Criar conta'}
          </button>
        </div>

        <p className="mt-5 text-center text-xs text-muted">
          O acesso à conta é separado do orçamento. Você pode revisar tudo antes de gerar o PDF.
        </p>
      </div>
    </section>
  )
}
