import { useMemo, useState } from 'react'
import { Building2, Plus, Search, X } from 'lucide-react'
import type { Quote } from '../types'
import { brl, cx, quoteTotal, relativeDate } from '../lib/format'
import { STATUS_META } from '../lib/status'
import logo from '../assets/logo_mg.png'

interface SidebarProps {
  quotes: Quote[]
  activeId: string
  onSelect: (id: string) => void
  onNew: () => void
  onOpenSettings: () => void
  onClose?: () => void
}

export function Sidebar({
  quotes,
  activeId,
  onSelect,
  onNew,
  onOpenSettings,
  onClose,
}: SidebarProps) {
  const [query, setQuery] = useState('')

  const sorted = useMemo(
    () => [...quotes].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)),
    [quotes],
  )

  const filtered = useMemo(() => {
    const term = query.trim().toLocaleLowerCase('pt-BR')
    if (!term) return sorted
    return sorted.filter((quote) =>
      [quote.client, quote.number, quote.serviceType, quote.location]
        .join(' ')
        .toLocaleLowerCase('pt-BR')
        .includes(term),
    )
  }, [sorted, query])

  return (
    <div className="flex h-full w-[286px] flex-col bg-navy-deep text-white">
      <div className="flex items-center gap-3 px-5 pb-4 pt-5">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white p-1 shadow-[0_6px_18px_-8px_rgba(0,0,0,0.8)]">
          <img src={logo} alt="" className="h-full w-full object-contain" />
        </div>
        <div className="min-w-0">
          <p className="truncate font-display text-[15px] font-semibold uppercase leading-tight tracking-[0.07em] text-white">
            MG Serviços Gerais
          </p>
          <p className="mt-0.5 text-[10.5px] text-white/45">Painel de orçamentos</p>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="icon-btn ml-auto text-white/60 hover:bg-white/10 hover:text-white lg:hidden"
            aria-label="Fechar menu"
          >
            <X size={18} />
          </button>
        )}
      </div>

      <div className="px-4">
        <button
          type="button"
          onClick={onNew}
          className="btn h-9.5 w-full bg-orange font-semibold text-white shadow-[0_12px_24px_-14px_rgba(243,107,8,0.9)] hover:bg-orange-deep"
        >
          <Plus size={16} strokeWidth={2.4} />
          Novo orçamento
        </button>
      </div>

      <div className="px-4 pb-1 pt-3">
        <div className="relative">
          <Search
            size={14}
            className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-white/35"
          />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar cliente ou número"
            aria-label="Buscar orçamento"
            className="w-full rounded-lg border border-white/10 bg-white/[0.06] py-2 pl-8 pr-3 text-[16px] text-white outline-none transition placeholder:text-white/35 focus:border-white/25 focus:bg-white/[0.09] lg:text-[11.5px]"
          />
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between px-5">
        <span className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-white/35">
          Seus orçamentos
        </span>
        <span className="rounded-full bg-white/8 px-1.5 py-0.5 text-[9.5px] font-medium tabular-nums text-white/50">
          {filtered.length}
        </span>
      </div>

      <div className="thin-scroll mt-1.5 flex-1 overflow-y-auto px-2 pb-3">
        {filtered.length === 0 ? (
          <div className="px-4 py-8 text-center">
            <p className="text-[11.5px] leading-relaxed text-white/40">
              {quotes.length === 0
                ? 'Nenhum orçamento ainda. Crie o primeiro acima.'
                : 'Nenhum resultado para esta busca.'}
            </p>
          </div>
        ) : (
          filtered.map((quote) => {
            const active = quote.id === activeId
            const status = STATUS_META[quote.status]
            return (
              <button
                key={quote.id}
                type="button"
                onClick={() => onSelect(quote.id)}
                className={cx(
                  'relative mb-0.5 block w-full rounded-lg border-l-2 px-3 py-2.5 text-left transition',
                  active
                    ? 'border-orange bg-white/[0.08]'
                    : 'border-transparent hover:bg-white/[0.045]',
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-[10.5px] font-semibold tracking-[0.12em] text-white/45">
                    {quote.number}
                  </span>
                  <span className="flex items-center gap-1.5 text-[9.5px] text-white/45">
                    <span className={cx('size-1.5 rounded-full', status.dotDark)} />
                    {status.label}
                  </span>
                </div>
                <p
                  className={cx(
                    'mt-1 truncate text-[12.5px] font-medium',
                    quote.client.trim() ? 'text-white/95' : 'text-white/55',
                  )}
                >
                  {quote.client.trim() || 'Sem cliente'}
                </p>
                <div className="mt-1 flex items-baseline justify-between gap-2">
                  <span className="truncate text-[10.5px] text-white/38">
                    {quote.serviceType.trim() || 'Sem tipo de serviço'}
                  </span>
                  <span className="shrink-0 font-display text-[12.5px] font-semibold tabular-nums text-white/70">
                    {brl(quoteTotal(quote))}
                  </span>
                </div>
                <p className="mt-1 text-[9.5px] text-white/28">
                  {quote.client.trim() ? relativeDate(quote.updatedAt) : 'Rascunho'}
                </p>
              </button>
            )
          })
        )}
      </div>

      <div className="border-t border-white/8 p-3">
        <button
          type="button"
          onClick={onOpenSettings}
          className="flex min-h-11 w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[11.5px] font-medium text-white/65 transition hover:bg-white/[0.06] hover:text-white"
        >
          <Building2 size={15} className="text-white/45" />
          Dados da empresa
        </button>
        <p className="mt-1.5 px-2.5 text-[9.5px] leading-relaxed text-white/28">
          Salvo automaticamente neste navegador. Exporte um backup em Dados da empresa.
        </p>
      </div>
    </div>
  )
}
