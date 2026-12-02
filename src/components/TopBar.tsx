import { useEffect, useRef, useState } from 'react'
import {
  Calculator,
  ChevronRight,
  Copy,
  Download,
  Loader2,
  Menu,
  Printer,
  Share2,
  Sparkles,
  Trash2,
  Check,
  MoreHorizontal,
} from 'lucide-react'
import type { Quote } from '../types'
import { brl, cx, quoteTotal } from '../lib/format'
import { STATUS_META, STATUS_ORDER } from '../lib/status'
import { StatusMenu } from './StatusMenu'

interface TopBarProps {
  quote: Quote
  saving: boolean
  savedAt: Date | null
  busy: boolean
  onOpenSidebar: () => void
  onStatusChange: (status: Quote['status']) => void
  onDownload: () => void
  onPrint: () => void
  onDuplicate: () => void
  onCopySummary: () => void
  onDelete: () => void
  onOpenServices: () => void
  onOpenAi: () => void
  onShare: () => void
}

export function TopBar({
  quote,
  saving,
  savedAt,
  busy,
  onOpenSidebar,
  onStatusChange,
  onDownload,
  onPrint,
  onDuplicate,
  onCopySummary,
  onDelete,
  onOpenServices,
  onOpenAi,
  onShare,
}: TopBarProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!menuOpen) return
    const handlePointer = (event: MouseEvent | TouchEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setMenuOpen(false)
    }
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('mousedown', handlePointer)
    document.addEventListener('touchstart', handlePointer)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('mousedown', handlePointer)
      document.removeEventListener('touchstart', handlePointer)
      document.removeEventListener('keydown', handleKey)
    }
  }, [menuOpen])

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center gap-2.5 border-b border-line bg-paper/90 px-3 backdrop-blur-md sm:gap-3 sm:px-6">
      <button
        type="button"
        className="icon-btn -ml-1 lg:hidden"
        onClick={onOpenSidebar}
        aria-label="Abrir lista de orçamentos"
      >
        <Menu size={19} />
      </button>

      <div className="min-w-0 flex-1">
        <div className="hidden items-center gap-1.5 text-[11px] text-muted sm:flex">
          <span>Orçamentos</span>
          <ChevronRight size={12} className="text-muted-soft" />
          <span className="font-display text-[11px] font-semibold tracking-[0.12em] text-ink">
            {quote.number}
          </span>
        </div>
        <div className="mt-0.5 flex min-w-0 items-center gap-2 sm:mt-1">
          <h1 className="truncate text-[13.5px] font-semibold text-ink sm:text-[14px]">
            {quote.client.trim() || 'Novo orçamento'}
          </h1>
          <span className="hidden text-[11px] text-muted md:inline">·</span>
          <span className="hidden font-display text-[13px] font-medium tabular-nums text-teal md:inline">
            {brl(quoteTotal(quote))}
          </span>
        </div>
      </div>

      <div className="hidden items-center gap-1.5 text-[11px] text-muted md:flex">
        {saving ? (
          <>
            <Loader2 size={13} className="animate-spin" />
            Salvando
          </>
        ) : (
          <>
            <Check size={13} className="text-ok" />
            <span title={savedAt ? savedAt.toLocaleTimeString('pt-BR') : undefined}>Salvo</span>
          </>
        )}
      </div>

      <div className="ml-1 hidden sm:block">
        <StatusMenu value={quote.status} onChange={onStatusChange} />
      </div>

      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={onPrint}
          className="icon-btn hidden sm:inline-flex"
          title="Imprimir orçamento"
          aria-label="Imprimir orçamento"
        >
          <Printer size={17} />
        </button>

        <div ref={menuRef} className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen((current) => !current)}
            className={cx('icon-btn', menuOpen && 'bg-ink/[0.06] text-ink')}
            title="Mais ações"
            aria-label="Mais ações"
            aria-expanded={menuOpen}
          >
            <MoreHorizontal size={18} />
          </button>
          {menuOpen && (
            <div className="absolute right-0 top-10 z-30 w-56 overflow-hidden rounded-xl border border-line bg-white p-1 shadow-float">
              <div className="px-1.5 pb-1.5 pt-1 sm:hidden">
                <p className="px-1 text-[9.5px] font-semibold uppercase tracking-[0.16em] text-muted-soft">
                  Status do orçamento
                </p>
                <div className="mt-1.5 grid grid-cols-2 gap-1">
                  {STATUS_ORDER.map((status) => {
                    const option = STATUS_META[status]
                    const active = status === quote.status
                    return (
                      <button
                        key={status}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          onStatusChange(status)
                          setMenuOpen(false)
                        }}
                        className={cx(
                          'flex min-h-10 items-center gap-1.5 rounded-lg border px-2 text-left text-[11px] font-semibold transition',
                          active
                            ? 'border-teal/40 bg-teal-soft text-teal'
                            : 'border-line-soft bg-white text-ink hover:bg-[#F7F4EC]',
                        )}
                      >
                        <span className={cx('size-1.5 shrink-0 rounded-full', option.dot)} />
                        {option.label}
                      </button>
                    )
                  })}
                </div>
              </div>
              <div className="my-1 h-px bg-line-soft sm:hidden" />
              <button
                type="button"
                onClick={() => {
                  onDuplicate()
                  setMenuOpen(false)
                }}
                className="flex min-h-10 w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[12.5px] text-ink transition hover:bg-[#F7F4EC]"
              >
                <Copy size={14} className="text-muted" /> Duplicar orçamento
              </button>
              <button
                type="button"
                onClick={() => {
                  onCopySummary()
                  setMenuOpen(false)
                }}
                className="flex min-h-10 w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[12.5px] text-ink transition hover:bg-[#F7F4EC]"
              >
                <Copy size={14} className="text-muted" /> Copiar resumo
              </button>
              <button
                type="button"
                onClick={() => {
                  onPrint()
                  setMenuOpen(false)
                }}
                className="flex min-h-10 w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[12.5px] text-ink transition hover:bg-[#F7F4EC] sm:hidden"
              >
                <Printer size={14} className="text-muted" /> Imprimir orçamento
              </button>
              <button
                type="button"
                onClick={() => {
                  onOpenServices()
                  setMenuOpen(false)
                }}
                className="flex min-h-10 w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[12.5px] text-ink transition hover:bg-[#F7F4EC]"
              >
                <Calculator size={14} className="text-muted" /> Calculadora de serviços
              </button>
              <button
                type="button"
                onClick={() => {
                  onOpenAi()
                  setMenuOpen(false)
                }}
                className="flex min-h-10 w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[12.5px] text-ink transition hover:bg-[#F7F4EC]"
              >
                <Sparkles size={14} className="text-orange" /> Gerar orçamento com IA
              </button>
              <div className="my-1 h-px bg-line-soft" />
              <button
                type="button"
                onClick={() => {
                  onDelete()
                  setMenuOpen(false)
                }}
                className="flex min-h-10 w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[12.5px] text-danger transition hover:bg-danger-soft"
              >
                <Trash2 size={14} /> Excluir orçamento
              </button>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onShare}
          disabled={busy}
          className="icon-btn"
          title="Compartilhar orçamento"
          aria-label="Compartilhar orçamento"
        >
          {busy ? <Loader2 size={17} className="animate-spin" /> : <Share2 size={17} />}
        </button>

        <button
          type="button"
          onClick={onDownload}
          disabled={busy}
          className="btn btn-primary ml-1 h-10 px-3 sm:h-9 sm:px-3.5"
        >
          {busy ? (
            <Loader2 size={15} className="animate-spin" />
          ) : (
            <Download size={15} />
          )}
          <span className="hidden sm:inline">{busy ? 'Gerando…' : 'Baixar PDF'}</span>
          <span className="sm:hidden">PDF</span>
        </button>
      </div>
    </header>
  )
}
