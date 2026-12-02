import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'
import type { QuoteStatus } from '../types'
import { STATUS_META, STATUS_ORDER } from '../lib/status'
import { cx } from '../lib/format'

interface StatusMenuProps {
  value: QuoteStatus
  onChange: (status: QuoteStatus) => void
}

export function StatusMenu({ value, onChange }: StatusMenuProps) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const meta = STATUS_META[value]

  useEffect(() => {
    if (!open) return
    const handlePointer = (event: MouseEvent | TouchEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false)
    }
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', handlePointer)
    document.addEventListener('touchstart', handlePointer)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('mousedown', handlePointer)
      document.removeEventListener('touchstart', handlePointer)
      document.removeEventListener('keydown', handleKey)
    }
  }, [open])

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={cx(
          'inline-flex h-10 items-center gap-1.5 rounded-full border px-3 text-[11.5px] font-semibold transition hover:brightness-[0.98] lg:h-7 lg:px-2.5 lg:text-[11px]',
          meta.chip,
        )}
      >
        <span className={cx('size-1.5 rounded-full', meta.dot)} />
        {meta.label}
        <ChevronDown size={12} className="opacity-60" />
      </button>
      {open && (
        <div
          className="absolute left-0 top-11 z-30 w-46 overflow-hidden rounded-xl border border-line bg-white p-1 shadow-float lg:top-9"
          role="listbox"
        >
          {STATUS_ORDER.map((status) => {
            const option = STATUS_META[status]
            return (
              <button
                key={status}
                type="button"
                role="option"
                aria-selected={status === value}
                onClick={() => {
                  onChange(status)
                  setOpen(false)
                }}
                className="flex min-h-10 w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[12.5px] font-medium text-ink transition hover:bg-[#F7F4EC] lg:min-h-0"
              >
                <span className={cx('size-1.5 rounded-full', option.dot)} />
                {option.label}
                {status === value && <Check size={14} className="ml-auto text-teal" />}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
