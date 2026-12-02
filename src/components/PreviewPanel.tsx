import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Eye, Maximize2, Printer } from 'lucide-react'
import type { Company, Quote } from '../types'
import { Paper } from './Paper'
import { Modal } from './Modal'

interface PreviewPanelProps {
  quote: Quote
  company: Company
  onPrint: () => void
}

export function PreviewPanel({ quote, company, onPrint }: PreviewPanelProps) {
  const outerRef = useRef<HTMLDivElement>(null)
  const paperRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0.8)
  const [paperWidth, setPaperWidth] = useState(794)
  const [height, setHeight] = useState(1123)
  const [expanded, setExpanded] = useState(false)

  useLayoutEffect(() => {
    const outer = outerRef.current
    const paper = paperRef.current
    if (!outer || !paper) return

    const measure = () => {
      const width = paper.offsetWidth || 794
      const available = outer.clientWidth || width
      const nextScale = Math.min(1, available / width)
      setPaperWidth(width)
      setScale(nextScale)
      setHeight(paper.offsetHeight * nextScale)
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(outer)
    observer.observe(paper)
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  useEffect(() => {
    if (!expanded) return
    const id = window.setTimeout(() => {
      if (paperRef.current) setHeight(paperRef.current.offsetHeight * scale)
    }, 50)
    return () => window.clearTimeout(id)
  }, [expanded, scale])

  return (
    <div className="lg:sticky lg:top-[78px]">
      <div className="mb-2.5 flex items-center justify-between gap-2 px-0.5">
        <div className="flex items-center gap-2">
          <Eye size={14} className="text-muted" />
          <span className="text-[9.5px] font-semibold uppercase tracking-[0.17em] text-muted">
            Pré-visualização
          </span>
        </div>
        <div className="flex items-center gap-1">
          <span
            className="rounded-md border border-line bg-white px-1.5 py-0.5 font-display text-[10px] font-semibold tabular-nums tracking-[0.06em] text-muted"
            title="Escala da prévia"
          >
            {Math.round(scale * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="flex size-7 items-center justify-center rounded-md text-muted transition hover:bg-ink/[0.06] hover:text-ink"
            title="Ampliar prévia"
            aria-label="Ampliar prévia"
          >
            <Maximize2 size={14} />
          </button>
          <button
            type="button"
            onClick={onPrint}
            className="flex size-7 items-center justify-center rounded-md text-muted transition hover:bg-ink/[0.06] hover:text-ink"
            title="Imprimir"
            aria-label="Imprimir"
          >
            <Printer size={14} />
          </button>
        </div>
      </div>

      <div className="light-scroll rounded-2xl border border-line bg-[#EAE5D9] p-2.5 sm:p-3.5 lg:max-h-[calc(100svh-132px)] lg:overflow-y-auto">
        <div
          ref={outerRef}
          className="w-full cursor-zoom-in"
          onClick={() => setExpanded(true)}
          title="Ampliar prévia"
        >
          <div className="mx-auto" style={{ width: Math.round(paperWidth * scale) }}>
            <div style={{ height: Math.ceil(height) }}>
              <div
                ref={paperRef}
                style={{ transform: `scale(${scale})`, transformOrigin: 'top left' }}
                className="w-[210mm] shadow-paper"
              >
                <Paper quote={quote} company={company} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-2.5 text-center text-[10px] leading-relaxed text-muted-soft">
        <span className="sm:hidden">Toque na prévia para ampliar.</span>
        <span className="hidden sm:inline">A prévia mantém o mesmo layout do PDF final.</span>
      </p>

      <Modal
        open={expanded}
        onClose={() => setExpanded(false)}
        title="Prévia do orçamento"
        eyebrow={quote.number}
        maxWidth="max-w-[880px]"
        footer={
          <div className="flex items-center justify-between gap-3">
            <p className="text-[10.5px] text-muted sm:text-[11px]">
              Arraste para os lados para ver a página inteira.
            </p>
            <button type="button" className="btn btn-outline" onClick={() => setExpanded(false)}>
              Fechar
            </button>
          </div>
        }
      >
        <div className="-mx-5 -my-5 overflow-x-auto bg-[#E9E4D8] p-4 sm:-mx-6 sm:p-6">
          <div className="mx-auto w-[210mm] shadow-paper">
            <Paper quote={quote} company={company} />
          </div>
        </div>
      </Modal>
    </div>
  )
}
