import { ArrowRight, Droplets, Hammer, Paintbrush, Sparkles, Wrench, Zap } from 'lucide-react'
import { TEMPLATES, type QuoteTemplate } from '../lib/templates'
import { Modal } from './Modal'
import { cx } from '../lib/format'

const ICONS = {
  zap: Zap,
  droplets: Droplets,
  paint: Paintbrush,
  hammer: Hammer,
  wrench: Wrench,
}

const TONES: Record<QuoteTemplate['icon'], string> = {
  zap: 'bg-orange-soft text-orange',
  droplets: 'bg-teal-soft text-teal',
  paint: 'bg-[#F4ECDC] text-[#9A6B2F]',
  hammer: 'bg-[#EDF0F5] text-navy',
  wrench: 'bg-ok-soft text-ok',
}

interface TemplatesModalProps {
  open: boolean
  onClose: () => void
  onApply: (template: QuoteTemplate) => void
}

export function TemplatesModal({ open, onClose, onApply }: TemplatesModalProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Comece com um modelo"
      eyebrow="Biblioteca de serviços"
      maxWidth="max-w-2xl"
      footer={
        <div className="flex items-start gap-2.5">
          <Sparkles size={14} className="mt-0.5 shrink-0 text-orange" />
          <p className="text-[11px] leading-relaxed text-muted">
            Aplicar um modelo substitui as etapas e os itens não inclusos atuais. Os dados do
            cliente e os valores já preenchidos são mantidos.
          </p>
        </div>
      }
    >
      <p className="mb-4 text-[12px] leading-relaxed text-muted">
        Escolha o tipo de serviço para preencher etapas, referências técnicas e exclusões com
        texto profissional. Você pode editar tudo depois.
      </p>

      <div className="grid gap-2.5 sm:grid-cols-2">
        {TEMPLATES.map((template) => {
          const Icon = ICONS[template.icon]
          return (
            <button
              key={template.id}
              type="button"
              onClick={() => onApply(template)}
              className="group flex flex-col rounded-xl border border-line-soft bg-white p-3.5 text-left transition hover:-translate-y-0.5 hover:border-teal/45 hover:shadow-card"
            >
              <div className="flex items-start gap-2.5">
                <span
                  className={cx(
                    'flex size-9 shrink-0 items-center justify-center rounded-lg',
                    TONES[template.icon],
                  )}
                >
                  <Icon size={17} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-semibold leading-tight text-ink">
                    {template.name}
                  </p>
                  <p className="mt-1 text-[11px] leading-snug text-muted">{template.summary}</p>
                </div>
                <ArrowRight
                  size={15}
                  className="mt-1 shrink-0 text-muted-soft transition group-hover:translate-x-0.5 group-hover:text-teal"
                />
              </div>
              <div className="mt-3 flex items-center gap-3 border-t border-line-soft pt-2 text-[10px] text-muted-soft">
                <span>{template.steps.length} etapas</span>
                <span className="size-0.5 rounded-full bg-line" />
                <span>{template.exclusions.length} itens não inclusos</span>
              </div>
            </button>
          )
        })}
      </div>
    </Modal>
  )
}
