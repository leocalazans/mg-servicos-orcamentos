import { useEffect, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { cx } from '../lib/format'

interface ModalProps {
  open: boolean
  onClose: () => void
  title: string
  eyebrow?: string
  children: ReactNode
  footer?: ReactNode
  maxWidth?: string
}

export function Modal({
  open,
  onClose,
  title,
  eyebrow,
  children,
  footer,
  maxWidth = 'max-w-xl',
}: ModalProps) {
  useEffect(() => {
    if (!open) return
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = previous
    }
  }, [open, onClose])

  if (!open) return null

  return createPortal(
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <button
        type="button"
        aria-label="Fechar"
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-navy-deep/55 backdrop-blur-[3px]"
      />
      <div
        className={cx(
          'relative z-10 flex max-h-[92svh] w-full flex-col overflow-hidden rounded-t-2xl border border-line bg-white shadow-float sm:rounded-2xl',
          maxWidth,
        )}
      >
        <div className="flex items-start justify-between gap-4 border-b border-line-soft px-5 py-4 sm:px-6">
          <div className="min-w-0">
            {eyebrow && (
              <p className="font-display text-[10.5px] font-semibold uppercase tracking-[0.18em] text-orange">
                {eyebrow}
              </p>
            )}
            <h2 className="mt-0.5 font-display text-[23px] font-semibold uppercase leading-tight tracking-[0.02em] text-navy">
              {title}
            </h2>
          </div>
          <button type="button" className="icon-btn -mr-1 mt-0.5" onClick={onClose} aria-label="Fechar">
            <X size={18} />
          </button>
        </div>
        <div className="light-scroll flex-1 overflow-y-auto px-5 py-5 sm:px-6">{children}</div>
        {footer && (
          <div className="border-t border-line-soft bg-[#FBFAF6] px-5 py-3.5 pb-[calc(0.875rem+env(safe-area-inset-bottom))] sm:px-6 sm:pb-3.5">
            {footer}
          </div>
        )}
      </div>
    </div>,
    document.body,
  )
}
