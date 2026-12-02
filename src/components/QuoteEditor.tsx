import type { ReactNode } from 'react'
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  ListChecks,
  Mail,
  Phone,
  Plus,
  Settings2,
  Sparkles,
  Trash2,
} from 'lucide-react'
import type { Company, MaterialsMode, Quote } from '../types'
import {
  brl,
  MATERIALS_LABEL,
  materialsCounted,
  quoteTotal,
  splitLines,
} from '../lib/format'
import { emptyStep } from '../lib/defaults'
import { MoneyInput } from './MoneyInput'

interface QuoteEditorProps {
  quote: Quote
  company: Company
  onChange: (patch: Partial<Quote>) => void
  onOpenSettings: () => void
  onOpenTemplates: () => void
}

const MATERIALS_OPTIONS: MaterialsMode[] = ['cliente', 'inclusos', 'a_parte', 'nao_aplica']

function Section({
  index,
  title,
  description,
  action,
  children,
}: {
  index: string
  title: string
  description: string
  action?: ReactNode
  children: ReactNode
}) {
  return (
    <section className="card p-4 sm:p-5">
      <header className="mb-4 flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <span className="mt-px font-display text-[26px] font-semibold leading-none text-orange/90">
            {index}
          </span>
          <div className="min-w-0">
            <h2 className="text-[14.5px] font-semibold leading-tight tracking-[-0.01em] text-ink">
              {title}
            </h2>
            <p className="mt-1 text-[11.5px] leading-relaxed text-muted">{description}</p>
          </div>
        </div>
        {action}
      </header>
      {children}
    </section>
  )
}

function MiniButton({
  label,
  onClick,
  disabled,
  danger,
  children,
}: {
  label: string
  onClick: () => void
  disabled?: boolean
  danger?: boolean
  children: ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className={
        danger
          ? 'flex size-10 items-center justify-center rounded-md text-muted-soft transition enabled:hover:bg-danger-soft enabled:hover:text-danger disabled:opacity-30 lg:size-7'
          : 'flex size-10 items-center justify-center rounded-md text-muted-soft transition enabled:hover:bg-[#EDE8DC] enabled:hover:text-ink disabled:opacity-30 lg:size-7'
      }
    >
      {children}
    </button>
  )
}

export function QuoteEditor({
  quote,
  company,
  onChange,
  onOpenSettings,
  onOpenTemplates,
}: QuoteEditorProps) {
  const counted = materialsCounted(quote.materialsMode)
  const total = quoteTotal(quote)
  const exclusions = splitLines(quote.exclusions)

  const updateStep = (id: string, patch: Partial<Quote['steps'][number]>) => {
    onChange({
      steps: quote.steps.map((step) => (step.id === id ? { ...step, ...patch } : step)),
    })
  }

  const moveStep = (index: number, direction: number) => {
    const target = index + direction
    if (target < 0 || target >= quote.steps.length) return
    const next = [...quote.steps]
    ;[next[index], next[target]] = [next[target], next[index]]
    onChange({ steps: next })
  }

  return (
    <div className="space-y-3.5">
      <Section
        index="01"
        title="Cliente e obra"
        description="Quem recebe o orçamento e onde o serviço será executado."
      >
        <div className="grid gap-3.5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="label" htmlFor="quote-client">
              Cliente
            </label>
            <input
              id="quote-client"
              className="input"
              autoComplete="off"
              value={quote.client}
              onChange={(event) => onChange({ client: event.target.value })}
              placeholder="Nome do cliente ou empresa"
            />
          </div>
          <div>
            <label className="label" htmlFor="quote-date">
              Data do orçamento
            </label>
            <input
              id="quote-date"
              type="date"
              className="input"
              value={quote.date}
              onChange={(event) => onChange({ date: event.target.value })}
            />
          </div>
          <div>
            <label className="label" htmlFor="quote-service">
              Tipo de serviço
            </label>
            <input
              id="quote-service"
              className="input"
              autoComplete="off"
              value={quote.serviceType}
              onChange={(event) => onChange({ serviceType: event.target.value })}
              placeholder="Ex.: Reforma residencial"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="label" htmlFor="quote-location">
              Local da obra
            </label>
            <input
              id="quote-location"
              className="input"
              autoComplete="off"
              value={quote.location}
              onChange={(event) => onChange({ location: event.target.value })}
              placeholder="Endereço, bairro e cidade"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="label" htmlFor="quote-standards">
              Referências técnicas{' '}
              <span className="font-medium normal-case tracking-normal text-muted-soft">
                (opcional)
              </span>
            </label>
            <input
              id="quote-standards"
              className="input"
              autoComplete="off"
              value={quote.standards}
              onChange={(event) => onChange({ standards: event.target.value })}
              placeholder="Normas ou especificações aplicáveis"
            />
          </div>
        </div>
      </Section>

      <Section
        index="02"
        title="Serviços inclusos"
        description="Organize por etapa ou ambiente. Cada linha vira um tópico no PDF."
        action={
          <button
            type="button"
            onClick={onOpenTemplates}
            className="btn btn-outline h-10 shrink-0 px-3 text-[12px] lg:h-8 lg:px-2.5 lg:text-[11.5px]"
          >
            <Sparkles size={13} className="text-orange" />
            Modelos
          </button>
        }
      >
        <div className="space-y-2.5">
          {quote.steps.map((step, index) => (
            <div
              key={step.id}
              className="overflow-hidden rounded-xl border border-line-soft bg-[#FBFAF6]"
            >
              <div className="flex items-center gap-2 border-b border-line-soft px-3 py-1.5">
                <ListChecks size={13} className="text-muted-soft" />
                <span className="font-display text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                  Etapa {String(index + 1).padStart(2, '0')}
                </span>
                <div className="ml-auto flex items-center gap-0.5">
                  <MiniButton
                    label="Mover etapa para cima"
                    onClick={() => moveStep(index, -1)}
                    disabled={index === 0}
                  >
                    <ArrowUp size={13} />
                  </MiniButton>
                  <MiniButton
                    label="Mover etapa para baixo"
                    onClick={() => moveStep(index, 1)}
                    disabled={index === quote.steps.length - 1}
                  >
                    <ArrowDown size={13} />
                  </MiniButton>
                  <MiniButton
                    label="Remover etapa"
                    onClick={() =>
                      onChange({ steps: quote.steps.filter((item) => item.id !== step.id) })
                    }
                    danger
                  >
                    <Trash2 size={13} />
                  </MiniButton>
                </div>
              </div>
              <div className="space-y-2 p-2.5">
                <input
                  className="input bg-white font-medium sm:text-[13px]"
                  autoComplete="off"
                  aria-label={`Nome da etapa ${index + 1}`}
                  value={step.title}
                  onChange={(event) => updateStep(step.id, { title: event.target.value })}
                  placeholder="Nome da etapa ou ambiente"
                />
                <textarea
                  className="input-area min-h-[104px] bg-white sm:min-h-[76px] sm:text-[12.5px]"
                  aria-label={`Serviços da etapa ${index + 1}`}
                  value={step.details}
                  onChange={(event) => updateStep(step.id, { details: event.target.value })}
                  placeholder={'Descreva os serviços desta etapa.\nUm item por linha.'}
                />
              </div>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() => onChange({ steps: [...quote.steps, emptyStep()] })}
          className="mt-2.5 flex min-h-11 w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-[#CFC7B7] bg-[#FBFAF6] py-2.5 text-[12px] font-semibold text-navy transition hover:border-teal/40 hover:bg-teal-soft/50"
        >
          <Plus size={14} />
          Adicionar etapa
        </button>
      </Section>

      <Section
        index="03"
        title="Valores e pagamento"
        description="Informe a mão de obra e como o cliente vai pagar."
      >
        <div className="grid gap-3.5 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="quote-labor">
              Mão de obra
            </label>
            <MoneyInput
              key={`${quote.id}-labor`}
              id="quote-labor"
              value={quote.labor}
              onChange={(labor) => onChange({ labor })}
            />
          </div>
          <div>
            <label className="label" htmlFor="quote-materials">
              Materiais / equipamentos
            </label>
            <div className="relative">
              <select
                id="quote-materials"
                className="input appearance-none pr-8"
                value={quote.materialsMode}
                onChange={(event) =>
                  onChange({ materialsMode: event.target.value as MaterialsMode })
                }
              >
                {MATERIALS_OPTIONS.map((mode) => (
                  <option key={mode} value={mode}>
                    {MATERIALS_LABEL[mode]}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={15}
                className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-soft"
              />
            </div>
          </div>
          {counted && (
            <div className="sm:col-span-2">
              <label className="label" htmlFor="quote-material-value">
                Valor de materiais
              </label>
              <MoneyInput
                key={`${quote.id}-materials`}
                id="quote-material-value"
                value={quote.materialsValue}
                onChange={(materialsValue) => onChange({ materialsValue })}
              />
            </div>
          )}
        </div>

        <div className="mt-3.5 flex items-end justify-between gap-4 rounded-xl bg-navy px-4 py-3.5">
          <div className="min-w-0">
            <p className="text-[9px] font-semibold uppercase tracking-[0.17em] text-white/55">
              Valor total do orçamento
            </p>
            <p className="mt-1 text-[10.5px] leading-snug text-white/45">
              {counted && quote.materialsValue > 0
                ? `Mão de obra ${brl(quote.labor)} + materiais ${brl(quote.materialsValue)}`
                : 'Somente mão de obra'}
            </p>
          </div>
          <p className="shrink-0 font-display text-[24px] font-semibold leading-none tabular-nums text-white sm:text-[27px]">
            {brl(total)}
          </p>
        </div>

        <div className="mt-3.5">
          <label className="label" htmlFor="quote-payment">
            Condições de pagamento
          </label>
          <textarea
            id="quote-payment"
            className="input-area min-h-[92px] sm:min-h-[68px] sm:text-[12.5px]"
            value={quote.payment}
            onChange={(event) => onChange({ payment: event.target.value })}
            placeholder="Ex.: 50% na aprovação e 50% na entrega."
          />
        </div>
      </Section>

      <Section
        index="04"
        title="Itens não inclusos"
        description="Deixe claro o que não faz parte deste valor."
        action={
          <span className="shrink-0 rounded-full bg-[#F4F0E7] px-2 py-1 text-[10px] font-semibold text-muted">
            {exclusions.length} {exclusions.length === 1 ? 'item' : 'itens'}
          </span>
        }
      >
        <textarea
          className="input-area min-h-[118px] sm:min-h-[92px] sm:text-[12.5px]"
          aria-label="Itens não inclusos"
          value={quote.exclusions}
          onChange={(event) => onChange({ exclusions: event.target.value })}
          placeholder={'Materiais e equipamentos\nReparos de alvenaria e pintura'}
        />
        <p className="field-hint">Um item por linha. Cada linha aparece como tópico no orçamento.</p>
      </Section>

      <Section
        index="05"
        title="Prazo de execução"
        description="Quando começa e quanto tempo leva."
      >
        <div className="grid gap-3.5 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="quote-deadline">
              Prazo estimado
            </label>
            <input
              id="quote-deadline"
              className="input"
              autoComplete="off"
              value={quote.deadline}
              onChange={(event) => onChange({ deadline: event.target.value })}
              placeholder="Ex.: 30 a 40 dias"
            />
          </div>
          <div>
            <label className="label" htmlFor="quote-start">
              Contagem a partir de
            </label>
            <input
              id="quote-start"
              className="input"
              autoComplete="off"
              value={quote.startCondition}
              onChange={(event) => onChange({ startCondition: event.target.value })}
              placeholder="Ex.: após a aprovação e liberação do local"
            />
          </div>
        </div>
      </Section>

      <Section
        index="06"
        title="Observações e validade"
        description="Condições gerais, garantias e validade da proposta."
      >
        <label className="label" htmlFor="quote-observations">
          Observações e condições gerais
        </label>
        <textarea
          id="quote-observations"
          className="input-area min-h-[136px] sm:min-h-[110px] sm:text-[12.5px]"
          value={quote.observations}
          onChange={(event) => onChange({ observations: event.target.value })}
          placeholder="Garantias, condições de acesso, alterações de escopo…"
        />
        <p className="field-hint">Um item por linha. Cada linha vira um tópico no orçamento.</p>

        <div className="mt-3.5 sm:max-w-[220px]">
          <label className="label" htmlFor="quote-validity">
            Validade do orçamento
          </label>
          <input
            id="quote-validity"
            className="input"
            autoComplete="off"
            value={quote.validity}
            onChange={(event) => onChange({ validity: event.target.value })}
            placeholder="Ex.: 15 dias"
          />
        </div>
      </Section>

      <Section
        index="07"
        title="Responsável e contato"
        description="Dados que aparecem no cabeçalho e no rodapé do documento."
      >
        <div className="flex flex-col gap-3 rounded-xl border border-line-soft bg-[#FBFAF6] p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0 space-y-1.5">
            <p className="text-[13px] font-semibold text-ink">{company.responsible}</p>
            <p className="flex items-center gap-2 text-[11.5px] text-muted">
              <Phone size={13} className="text-muted-soft" />
              {company.phone}
            </p>
            <p className="flex items-center gap-2 break-all text-[11.5px] text-muted">
              <Mail size={13} className="shrink-0 text-muted-soft" />
              {company.email}
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenSettings}
            className="btn btn-outline h-11 shrink-0 self-start lg:h-9 lg:self-center"
          >
            <Settings2 size={14} />
            Editar dados
          </button>
        </div>
      </Section>

      <p className="px-1 pb-1 pt-0.5 text-center text-[10.5px] leading-relaxed text-muted-soft">
        As alterações são salvas automaticamente neste navegador.
      </p>
    </div>
  )
}
