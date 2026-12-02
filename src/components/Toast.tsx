import { AlertTriangle, CheckCircle2 } from 'lucide-react'
import { cx } from '../lib/format'

export interface ToastMessage {
  id: number
  message: string
  tone: 'ok' | 'error'
}

export function Toast({ toast }: { toast: ToastMessage | null }) {
  if (!toast) return null
  return (
    <div className="toast-region pointer-events-none fixed bottom-[calc(1.5rem+env(safe-area-inset-bottom))] left-1/2 z-[90] -translate-x-1/2 px-4">
      <div
        key={toast.id}
        role="status"
        className={cx(
          'flex items-center gap-2.5 rounded-xl border px-4 py-3 text-[12.5px] font-medium shadow-float',
          toast.tone === 'error'
            ? 'border-[#F3C7C2] bg-white text-[#A62A1F]'
            : 'border-[#CBE7D9] bg-white text-[#11624C]',
        )}
        style={{ animation: 'toast-in 180ms ease-out' }}
      >
        {toast.tone === 'error' ? (
          <AlertTriangle size={16} className="shrink-0" />
        ) : (
          <CheckCircle2 size={16} className="shrink-0" />
        )}
        {toast.message}
      </div>
    </div>
  )
}
