import { useEffect, useState } from 'react'
import { Check, Loader2, Share2, Sparkles } from 'lucide-react'
import { Modal } from './Modal'
import { brl, MATERIALS_LABEL } from '../lib/format'
import { gerarOrcamentoComIa, type AiQuoteData } from '../lib/openrouter'

interface AiQuoteModalProps {
  open: boolean
  onClose: () => void
  onApply: (data: AiQuoteData) => void
  onSharePdf?: (data: AiQuoteData) => void | Promise<void>
  context?: AiQuoteData
}

export function AiQuoteModal({ open, onClose, onApply, onSharePdf, context }: AiQuoteModalProps) {
  const [prompt, setPrompt] = useState('')
  const [result, setResult] = useState<AiQuoteData | null>(null)
  const [generating, setGenerating] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!open) return
    setPrompt('')
    setResult(null)
    setError(null)
  }, [open])

  const handleGenerate = async () => {
    const text = prompt.trim()
    if (!text || generating) return
    setGenerating(true)
    setError(null)
    setResult(null)
    try {
      const data = await gerarOrcamentoComIa(text, context ?? undefined)
      setResult(data)
    } catch {
      setError(
        'Não foi possível gerar o orçamento agora. Verifique a chave da OpenRouter (OPENROUTER_API_KEY) e tente novamente.',
      )
    } finally {
      setGenerating(false)
    }
  }

  const canGenerate = prompt.trim().length > 0 && !generating

  const handleApply = () => {
    if (!result) return
    onApply(result)
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Gerar orçamento com IA"
      eyebrow="Assistente comercial"
      maxWidth="max-w-2xl"
      footer={
        <div className="flex items-center justify-between gap-3">
          <p className="text-[11px] leading-relaxed text-muted">
            A IA monta o orçamento nos moldes do sistema; você revisa antes de aplicar.
          </p>
          <div className="flex items-center gap-2">
            <button type="button" className="btn btn-outline h-11 px-3" onClick={onClose}>
              Fechar
            </button>
            {result ? (
              <>
                <button
                  type="button"
                  className="btn btn-outline h-11 px-3"
                  onClick={() => onSharePdf?.(result)}
                >
                  <Share2 size={15} />
                  Compartilhar PDF
                </button>
                <button type="button" className="btn btn-primary h-11 px-3" onClick={handleApply}>
                  <Check size={15} />
                  Aplicar no orçamento
                </button>
              </>
            ) : (
              <button
                type="button"
                className="btn btn-primary h-11 px-3"
                onClick={() => void handleGenerate()}
                disabled={!canGenerate}
              >
                {generating ? <Loader2 size={15} className="animate-spin" /> : <Sparkles size={15} />}
                {generating ? 'Gerando…' : 'Gerar orçamento'}
              </button>
            )}
          </div>
        </div>
      }
    >
      <div className="space-y-3.5">
        <div>
          <label className="label" htmlFor="ai-prompt">
            Prompt do orçamento
          </label>
          <textarea
            id="ai-prompt"
            className="input-area min-h-[120px] w-full"
            placeholder="Ex.: Cliente: Construtora Alfa. Serviço: instalação elétrica e hidráulica residencial. Etapa 1: quadro de distribuição com disjuntores e pontos de tomada. Etapa 2: circuitos e iluminação. Mão de obra: R$ 18.000. Materiais por conta do cliente."
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
          />
          <p className="mt-1.5 text-[11px] leading-relaxed text-muted">
            Descreva o que precisa no orçamento. A IA já entende a estrutura do sistema (etapas,
            padrões técnicos, exclusões, prazo, validade).
          </p>
        </div>

        {error && (
          <p className="rounded-xl border border-[#F3C7C2] bg-[#FBEFED] px-3 py-2.5 text-[12px] font-medium text-[#A62A1F]">
            {error}
          </p>
        )}

        {result && (
          <div className="rounded-xl border border-line bg-[#FBFAF6] p-3.5">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[9.5px] font-semibold uppercase tracking-[0.16em] text-muted-soft">
                  Cliente
                </p>
                <p className="mt-0.5 truncate text-[13px] font-semibold text-ink">
                  {result.client?.trim() || '—'}
                </p>
              </div>
              <div className="shrink-0 text-right">
                <p className="text-[9.5px] font-semibold uppercase tracking-[0.16em] text-muted-soft">
                  Valor dos serviços
                </p>
                <p className="mt-0.5 font-display text-[16px] font-semibold tabular-nums text-teal">
                  {brl(result.labor ?? 0)}
                </p>
              </div>
            </div>

            <div className="mt-3 grid gap-1.5 text-[11px] text-muted sm:grid-cols-2">
              <p className="min-w-0">
                <span className="font-semibold text-ink">Serviço:</span>{' '}
                {result.serviceType?.trim() || '—'}
              </p>
              <p className="min-w-0">
                <span className="font-semibold text-ink">Materiais:</span>{' '}
                {result.materialsMode
                  ? MATERIALS_LABEL[result.materialsMode]
                  : 'Não se aplica'}
              </p>
              <p className="min-w-0">
                <span className="font-semibold text-ink">Etapas geradas:</span>{' '}
                {result.steps?.length ?? 0}
              </p>
              <p className="min-w-0">
                <span className="font-semibold text-ink">Prazo:</span>{' '}
                {result.deadline?.trim() || '—'}
              </p>
            </div>
          </div>
        )}
      </div>
    </Modal>
  )
}
