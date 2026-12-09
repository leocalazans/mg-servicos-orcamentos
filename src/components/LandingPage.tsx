import {
  ArrowRight,
  Check,
  ClipboardList,
  Clock3,
  Droplets,
  Hammer,
  Mail,
  MapPin,
  MessageCircle,
  Paintbrush,
  Phone,
  ShieldCheck,
  Zap,
} from 'lucide-react'
import { DEFAULT_COMPANY } from '../lib/defaults'
import { GalleryGrid } from './GalleryGrid'
import logo from '../assets/logo_mg.png'

interface LandingPageProps {
  onStart: () => void
}

const SERVICES = [
  {
    icon: Zap,
    title: 'Elétrica',
    description:
      'Instalações e reformas elétricas, circuitos e quadros de energia conforme NBR 5410, com tudo testado antes da entrega.',
    items: ['Quadros e disjuntores', 'Pontos, tomadas e iluminação', 'Revisão de sobrecarga'],
  },
  {
    icon: Droplets,
    title: 'Hidráulica',
    description:
      'Instalações hidráulicas, pontos de água e reformas, com teste de estanqueidade e acabamento pronto para uso.',
    items: ['Água fria e quente', 'Esgoto e ventilação', 'Caça-vazamento e troca de tubulação'],
  },
  {
    icon: Paintbrush,
    title: 'Revestimentos e pinturas',
    description:
      'Massa, textura, pintura e acabamentos em superfícies internas e externas, com preparo correto da base.',
    items: ['Massa corrida e textura', 'Pintura interna e fachada', 'Porcelanato e revestimentos'],
  },
  {
    icon: Hammer,
    title: 'Reformas',
    description:
      'Reformas em geral, internas e de fachada, de um cômodo a uma casa inteira, com etapas organizadas.',
    items: ['Alvenaria e reboco', 'Drywall e forros', 'Laje, contrapiso e baldrame'],
  },
] as const

const TRUST = [
  {
    icon: ClipboardList,
    title: 'Orçamento por etapa',
    description: 'Cada serviço discriminado, com valor e prazo.',
  },
  {
    icon: ShieldCheck,
    title: 'Serviço com garantia',
    description: 'Execução seguindo as normas técnicas aplicáveis.',
  },
  {
    icon: Clock3,
    title: 'Resposta em até 1 dia útil',
    description: 'Orçamento pronto para você revisar e aprovar.',
  },
  {
    icon: MessageCircle,
    title: 'Atendimento direto',
    description: 'Você fala com o responsável pela obra.',
  },
] as const

const STEPS = [
  {
    title: 'Você descreve o serviço',
    description:
      'Conte o que precisa fazer — cômodo, metragem, acabamento desejado. Não precisa saber termos técnicos.',
  },
  {
    title: 'Montamos o orçamento',
    description:
      'Cada etapa é detalhada com valor, materiais, prazo e condições de pagamento. Sem letra miúda.',
  },
  {
    title: 'Você revisa e aprova',
    description:
      'Recebe o orçamento em PDF, tira dúvidas e ajusta o escopo antes de qualquer coisa começar.',
  },
  {
    title: 'Executamos e entregamos',
    description:
      'Equipe no local, acompanhamento do responsável e limpeza ao final de cada etapa da obra.',
  },
] as const

const HERO_CHECKS = [
  'Orçamento sem compromisso',
  'Normas técnicas (NBR)',
  'Atendimento em Mogi e região',
] as const

export function LandingPage({ onStart }: LandingPageProps) {
  const company = DEFAULT_COMPANY
  const phoneDigits = company.phone.replace(/\D/g, '')
  const telHref = `tel:+55${phoneDigits}`
  const whatsappHref = `https://wa.me/55${phoneDigits}?text=${encodeURIComponent(
    'Olá! Gostaria de um orçamento.',
  )}`

  return (
    <div className="min-h-svh bg-paper text-ink">
      <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <a href="#top" className="flex items-center gap-2.5">
            <img src={logo} alt="" className="h-9 w-auto object-contain" />
            <span className="leading-tight">
              <span className="block font-display text-[13px] font-semibold uppercase tracking-[0.1em] text-navy">
                MG Serviços
              </span>
              <span className="block text-[10px] uppercase tracking-[0.18em] text-muted">
                Gerais
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-7 text-[12.5px] font-medium text-ink/70 md:flex">
            <a href="#servicos" className="transition hover:text-navy">
              Serviços
            </a>
            <a href="#galeria" className="transition hover:text-navy">
              Galeria
            </a>
            <a href="#processo" className="transition hover:text-navy">
              Como funciona
            </a>
            <a href="#contato" className="transition hover:text-navy">
              Contato
            </a>
          </nav>

          <button type="button" onClick={onStart} className="btn btn-primary h-10 px-4">
            Entrar
            <ArrowRight size={15} />
          </button>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden border-b border-line">
        <div aria-hidden className="pointer-events-none absolute inset-0 grid-noise" />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-40 -top-40 size-[26rem] rounded-full bg-orange/10 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-52 right-0 size-[30rem] rounded-full bg-navy/5 blur-3xl"
        />

        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 py-14 sm:px-8 md:py-20 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-white/80 px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-navy">
              <span className="size-1.5 rounded-full bg-orange" />
              Mogi das Cruzes e região
            </p>

            <h1 className="mt-6 max-w-[19ch] font-display text-[2.7rem] font-semibold leading-[1.02] tracking-tight text-navy sm:text-[3.5rem]">
              Elétrica, hidráulica, revestimentos e reformas, com{' '}
              <span className="text-orange">orçamento claro</span>
            </h1>

            <p className="mt-6 max-w-[52ch] text-[15px] leading-relaxed text-ink/70">
              Você descreve o serviço, a gente monta o orçamento detalhado — etapa por etapa, com
              valor, prazo e condições. Sem surpresa no final da obra.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button type="button" onClick={onStart} className="btn btn-primary h-12 px-6 text-sm">
                Começar orçamento
                <ArrowRight size={16} />
              </button>
              <a href="#galeria" className="btn btn-outline h-12 px-6 text-sm">
                Ver obras
              </a>
            </div>

            <ul className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2">
              {HERO_CHECKS.map((item) => (
                <li key={item} className="flex items-center gap-1.5 text-[12px] text-muted">
                  <Check size={13} className="text-ok" strokeWidth={3} />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Mock de orçamento */}
          <div className="relative mx-auto w-full max-w-md lg:mr-0">
            <div
              aria-hidden
              className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-navy/10 via-transparent to-orange/10 blur-xl"
            />
            <div className="relative rotate-[-1.2deg] rounded-2xl border border-line bg-white shadow-paper">
              <div className="flex items-center justify-between border-b border-line-soft px-5 py-3">
                <div className="flex items-center gap-2">
                  <img src={logo} alt="" className="h-7 w-auto object-contain" />
                  <span className="font-display text-[11px] font-semibold uppercase tracking-[0.12em] text-navy">
                    MG Serviços
                  </span>
                </div>
                <span className="rounded-full bg-ok-soft px-2 py-0.5 text-[10px] font-semibold text-ok">
                  Aprovado
                </span>
              </div>

              <div className="px-5 py-4">
                <div className="h-1.5 w-20 rounded-full bg-orange" />
                <p className="mt-3 font-display text-[12.5px] font-semibold uppercase tracking-[0.1em] text-navy">
                  Orçamento ORC-2026-014
                </p>
                <dl className="mt-3 grid grid-cols-2 gap-2 text-[11px]">
                  <div>
                    <dt className="text-muted">Cliente</dt>
                    <dd className="font-semibold text-ink">Residência — Jd. Armênia</dd>
                  </div>
                  <div>
                    <dt className="text-muted">Prazo</dt>
                    <dd className="font-semibold text-ink">3 dias úteis</dd>
                  </div>
                </dl>

                <div className="mt-4 space-y-2">
                  {[
                    ['01', 'Pintura interna — 68 m²', 'R$ 2.040'],
                    ['02', 'Massa corrida — 68 m²', 'R$ 1.360'],
                    ['03', 'Troca de tomadas', 'R$ 450'],
                  ].map(([n, label, value]) => (
                    <div key={n} className="flex items-center gap-2 text-[11px]">
                      <span className="flex size-5 shrink-0 items-center justify-center rounded-md bg-paper text-[9px] font-bold text-navy">
                        {n}
                      </span>
                      <span className="min-w-0 flex-1 truncate text-ink/75">{label}</span>
                      <span className="font-semibold text-navy">{value}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between rounded-lg bg-navy px-3 py-2.5">
                  <span className="text-[10px] uppercase tracking-[0.12em] text-cream/70">
                    Total
                  </span>
                  <span className="font-display text-lg font-semibold text-cream">
                    R$ 3.850,00
                  </span>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-14 left-2 flex items-center gap-2 rounded-xl border border-line bg-white px-3.5 py-2.5 shadow-card sm:-left-6">
              <span className="flex size-8 items-center justify-center rounded-lg bg-orange-soft text-orange">
                <ShieldCheck size={16} />
              </span>
              <div className="leading-tight">
                <p className="text-[9.5px] uppercase tracking-[0.12em] text-muted">Garantia</p>
                <p className="font-display text-[13px] font-semibold text-navy">90 dias</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Faixa de confiança */}
      <section className="bg-navy text-cream">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-x-6 gap-y-5 px-5 py-8 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
          {TRUST.map((item) => (
            <div key={item.title} className="flex items-start gap-3">
              <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg bg-cream/10 text-orange">
                <item.icon size={17} strokeWidth={2.2} />
              </span>
              <div>
                <p className="font-display text-[13.5px] font-semibold uppercase tracking-[0.06em]">
                  {item.title}
                </p>
                <p className="mt-0.5 text-[11.5px] leading-relaxed text-cream/60">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Serviços */}
      <section id="servicos" className="scroll-mt-20">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 md:py-20">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-orange">
              Serviços
            </p>
            <h2 className="mt-2 font-display text-[2rem] font-semibold leading-tight tracking-tight text-navy sm:text-[2.4rem]">
              Obra completa com uma equipe só
            </h2>
            <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
              Da instalação elétrica ao acabamento final. Você não precisa coordenar vários
              profissionais nem descobrir depois que faltou um item no orçamento.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {SERVICES.map((service) => (
              <article
                key={service.title}
                className="group rounded-2xl border border-line bg-white p-6 shadow-card transition duration-200 hover:-translate-y-0.5 hover:shadow-float"
              >
                <span className="flex size-11 items-center justify-center rounded-xl bg-orange text-white shadow-[0_10px_22px_-14px_rgba(243,107,8,1)]">
                  <service.icon size={20} strokeWidth={2.2} />
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-navy">
                  {service.title}
                </h3>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">
                  {service.description}
                </p>
                <ul className="mt-4 space-y-1.5 border-t border-line-soft pt-4">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-[12px] text-ink/75">
                      <Check size={13} className="shrink-0 text-ok" strokeWidth={3} />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Galeria */}
      <section
        id="galeria"
        className="scroll-mt-20 border-y border-line bg-cream"
      >
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 md:py-20">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-orange">
                Galeria
              </p>
              <h2 className="mt-2 font-display text-[2rem] font-semibold leading-tight tracking-tight text-navy sm:text-[2.4rem]">
                Obras executadas pela equipe
              </h2>
              <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
                Um pouco do que já saiu do papel: instalações, revestimentos e reformas em Mogi
                das Cruzes e região.
              </p>
            </div>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
            >
              <MessageCircle size={15} />
              Falar sobre minha obra
            </a>
          </div>

          <div className="mt-10">
            <GalleryGrid />
          </div>
        </div>
      </section>

      {/* Processo */}
      <section id="processo" className="scroll-mt-20">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 md:py-20">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-orange">
                Como funciona
              </p>
              <h2 className="mt-2 font-display text-[2rem] font-semibold leading-tight tracking-tight text-navy sm:text-[2.4rem]">
                Quatro passos, sem enrolação
              </h2>
              <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
                O mesmo padrão em qualquer tamanho de serviço. Você acompanha cada etapa e sabe
                exatamente o que está contratando.
              </p>

              <div className="mt-4 rounded-2xl border border-dashed border-line bg-white/60 p-5">
                <p className="font-display text-[13px] font-semibold uppercase tracking-[0.08em] text-navy">
                  Prefere falar direto?
                </p>
                <p className="mt-1 text-[12px] leading-relaxed text-muted">
                  Tire dúvidas com o responsável antes de fechar o orçamento.
                </p>
                <a href={telHref} className="btn btn-outline mt-3 w-full">
                  <Phone size={15} />
                  {company.phone}
                </a>
              </div>
            </div>

            <ol className="space-y-4">
              {STEPS.map((step, index) => (
                <li
                  key={step.title}
                  className="flex gap-4 rounded-2xl border border-line bg-white p-5"
                >
                  <span className="relative z-10 flex size-11 shrink-0 items-center justify-center rounded-xl border border-line bg-white font-display text-lg font-semibold text-navy shadow-card">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold tracking-tight text-navy">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-[12.5px] leading-relaxed text-muted">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="px-5 pb-16 sm:px-8">
        <div className="relative mx-auto w-full max-w-6xl overflow-hidden rounded-3xl bg-navy px-6 py-12 sm:px-12">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-16 -top-20 size-72 rounded-full bg-orange/25 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-10"
            style={{
              backgroundImage: 'radial-gradient(#fff4ea 1px, transparent 1px)',
              backgroundSize: '22px 22px',
            }}
          />
          <div className="relative flex flex-wrap items-end justify-between gap-8">
            <div className="max-w-xl">
              <h2 className="font-display text-[1.9rem] font-semibold leading-tight tracking-tight text-cream sm:text-[2.4rem]">
                Pronto para tirar a obra do papel?
              </h2>
              <p className="mt-3 text-[13.5px] leading-relaxed text-cream/70">
                Monte seu orçamento em poucos minutos e receba tudo detalhado, pronto para
                aprovar. Sem compromisso.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={onStart} className="btn btn-primary h-12 px-6">
                Começar orçamento
                <ArrowRight size={16} />
              </button>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="btn h-12 border-cream/25 bg-transparent px-6 text-cream hover:bg-cream/10"
              >
                <MessageCircle size={16} />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Rodapé */}
      <footer id="contato" className="scroll-mt-20 bg-navy-deep text-cream">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex size-10 items-center justify-center rounded-xl bg-cream/95 p-1.5">
                <img src={logo} alt="" className="h-full w-full object-contain" />
              </span>
              <span className="font-display text-sm font-semibold uppercase tracking-[0.1em]">
                {company.name}
              </span>
            </div>
            <p className="mt-4 max-w-sm text-[12.5px] leading-relaxed text-cream/60">
              {company.tagline} — construção civil, reformas e instalações em Mogi das Cruzes e
              região.
            </p>
          </div>

          <div>
            <p className="font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-cream/45">
              Contato
            </p>
            <ul className="mt-4 space-y-3 text-[12.5px]">
              <li>
                <a
                  href={telHref}
                  className="flex items-center gap-2.5 text-cream/80 transition hover:text-cream"
                >
                  <Phone size={14} className="text-orange" />
                  {company.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${company.email}`}
                  className="flex items-center gap-2.5 text-cream/80 transition hover:text-cream"
                >
                  <Mail size={14} className="text-orange" />
                  {company.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-cream/80">
                <MapPin size={14} className="text-orange" />
                Mogi das Cruzes — SP
              </li>
            </ul>
          </div>

          <div>
            <p className="font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-cream/45">
              Navegação
            </p>
            <ul className="mt-4 space-y-2.5 text-[12.5px] text-cream/70">
              <li>
                <a href="#servicos" className="transition hover:text-cream">
                  Serviços
                </a>
              </li>
              <li>
                <a href="#galeria" className="transition hover:text-cream">
                  Galeria
                </a>
              </li>
              <li>
                <a href="#processo" className="transition hover:text-cream">
                  Como funciona
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onStart}
                  className="transition hover:text-cream"
                >
                  Entrar no painel
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-cream/10">
          <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 px-5 py-5 text-[11px] text-cream/45 sm:px-8">
            <p>
              © {new Date().getFullYear()} {company.name}. Todos os direitos reservados.
            </p>
            <p>{company.tagline}</p>
          </div>
        </div>
      </footer>

      <a
        href={whatsappHref}
        target="_blank"
        rel="noreferrer"
        aria-label="Falar no WhatsApp"
        className="fixed bottom-5 right-5 z-40 flex size-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-float transition hover:scale-105"
      >
        <MessageCircle size={22} strokeWidth={2.3} />
      </a>
    </div>
  )
}
