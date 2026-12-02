import { Droplets, Hammer, Paintbrush, Zap } from 'lucide-react'

interface LandingPageProps {
  onStart: () => void
}

const SERVICES = [
  {
    icon: Zap,
    title: 'Elétrica',
    description:
      'Instalações e reformas elétricas, circuitos e quadros de energia conforme NBR 5410, deixando tudo testado e funcionando.',
  },
  {
    icon: Droplets,
    title: 'Hidráulica',
    description:
      'Instalações hidráulicas, pontos de água e reformas, prontas para uso.',
  },
  {
    icon: Paintbrush,
    title: 'Revestimentos e pinturas',
    description:
      'Massa, textura, pintura e acabamentos em superfícies internas e externas.',
  },
  {
    icon: Hammer,
    title: 'Reformas',
    description:
      'Reformas em geral, internas e de fachada, de um cômodo a uma casa inteira.',
  },
] as const

export function LandingPage({ onStart }: LandingPageProps) {
  return (
    <section className="relative min-h-svh bg-paper text-ink">
      <div className="mx-auto flex min-h-svh w-full max-w-6xl flex-col px-5 py-7 sm:px-8">
        <header className="flex items-center justify-between gap-4">
          <div>
            <p className="font-display text-base font-semibold tracking-tight text-navy">
              MG Serviços Gerais
            </p>
            <p className="text-xs text-muted">Construção civil · Mogi das Cruzes</p>
          </div>
          <button
            type="button"
            onClick={onStart}
            className="btn btn-outline h-11 px-4"
          >
            Entrar
          </button>
        </header>

        <div className="grid flex-1 items-center gap-10 py-12 md:grid-cols-[1.1fr_0.9fr] md:gap-14 md:py-16">
          <div>
            <h1 className="max-w-[14ch] font-display text-[2.6rem] font-semibold leading-[1.02] tracking-tight text-navy sm:text-[3.4rem]">
              Elétrica, hidráulica, revestimentos e reformas, com orçamento claro
            </h1>

            <p className="mt-6 max-w-[52ch] text-base leading-relaxed text-ink/75">
              Você descreve o serviço, a gente monta o orçamento detalhado — etapa por
              etapa, com valor, prazo e condições. Sem surpresa no final da obra.
            </p>

            <button
              type="button"
              onClick={onStart}
              className="btn btn-primary mt-8 h-12 px-6"
            >
              Começar orçamento
            </button>

            <p className="mt-4 max-w-[46ch] text-sm text-muted">
              Leva um minuto para preencher. Você revisa tudo antes de gerar o PDF.
            </p>
          </div>

          <aside className="rounded-2xl bg-navy p-7 text-cream shadow-float sm:p-9">
            <h2 className="font-display text-2xl font-semibold tracking-tight">
              O que a gente faz
            </h2>
            <ul className="mt-7 space-y-6">
              {SERVICES.map((service) => (
                <li key={service.title} className="flex items-start gap-4">
                  <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg bg-orange text-white">
                    <service.icon size={18} strokeWidth={2.2} />
                  </span>
                  <div>
                    <p className="font-display text-lg font-semibold leading-tight">
                      {service.title}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-cream/75">
                      {service.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </aside>
        </div>

        <footer className="border-t border-line pt-6">
          <p className="text-sm text-muted">
            MG Serviços Gerais — construção civil em Mogi das Cruzes.
          </p>
        </footer>
      </div>
    </section>
  )
}
