import { useCallback, useEffect, useState } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  Droplets,
  Hammer,
  Paintbrush,
  X,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import { cx } from '../lib/format'
import { GALLERY, type GalleryCategory, type GalleryItem } from '../lib/gallery'

const CATEGORY_ICON: Record<GalleryCategory, LucideIcon> = {
  Elétrica: Zap,
  Hidráulica: Droplets,
  Pintura: Paintbrush,
  Reforma: Hammer,
}

function Placeholder({ item, compact = false }: { item: GalleryItem; compact?: boolean }) {
  const Icon = CATEGORY_ICON[item.category]
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center gap-3 overflow-hidden bg-navy-deep">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage: 'radial-gradient(#fff4ea 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-orange/20 blur-2xl"
      />
      <span
        className={cx(
          'relative flex items-center justify-center rounded-2xl bg-orange text-white shadow-float',
          compact ? 'size-12' : 'size-14',
        )}
      >
        <Icon size={compact ? 22 : 26} strokeWidth={2.2} />
      </span>
      <div className="relative px-4 text-center">
        <p className="text-[11px] uppercase tracking-[0.14em] text-cream/45">Foto em breve</p>
      </div>
    </div>
  )
}

function GalleryMedia({ item, compact = false }: { item: GalleryItem; compact?: boolean }) {
  const [broken, setBroken] = useState(false)

  if (broken) return <Placeholder item={item} compact={compact} />

  return (
    <img
      src={item.src}
      alt={item.alt}
      loading="lazy"
      decoding="async"
      onError={() => setBroken(true)}
      className="h-full w-full object-cover"
    />
  )
}

export function GalleryGrid() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const close = useCallback(() => setOpenIndex(null), [])
  const step = useCallback((direction: 1 | -1) => {
    setOpenIndex((current) => {
      if (current === null) return current
      return (current + direction + GALLERY.length) % GALLERY.length
    })
  }, [])

  useEffect(() => {
    if (openIndex === null) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
      if (event.key === 'ArrowRight') step(1)
      if (event.key === 'ArrowLeft') step(-1)
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [openIndex, close, step])

  const current = openIndex === null ? null : GALLERY[openIndex]

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {GALLERY.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setOpenIndex(index)}
            aria-label={`Ampliar foto: ${item.title}`}
            className="group relative block aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-navy-deep text-left shadow-card transition duration-200 hover:-translate-y-0.5 hover:shadow-float focus-visible:-translate-y-0.5"
          >
            <div className="absolute inset-0 transition duration-500 group-hover:scale-[1.04]">
              <GalleryMedia item={item} />
            </div>

            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-navy-deep/10 to-transparent opacity-90"
            />

            <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-navy">
              {item.category}
            </span>

            <div className="absolute inset-x-0 bottom-0 p-4">
              <p className="font-display text-lg font-semibold leading-tight text-cream">
                {item.title}
              </p>
              <p className="mt-0.5 text-[11px] uppercase tracking-[0.12em] text-cream/65">
                {item.location}
              </p>
            </div>
          </button>
        ))}
      </div>

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          className="fixed inset-0 z-[90] flex flex-col bg-navy-deep/95 px-4 py-6 backdrop-blur-sm sm:px-6"
          onClick={close}
        >
          <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4">
            <div>
              <p className="font-display text-lg font-semibold text-cream sm:text-xl">
                {current.title}
              </p>
              <p className="text-[11px] uppercase tracking-[0.14em] text-cream/60">
                {current.category} · {current.location}
              </p>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Fechar galeria"
              className="flex size-10 shrink-0 items-center justify-center rounded-full border border-cream/25 text-cream transition hover:bg-cream/10"
            >
              <X size={18} />
            </button>
          </div>

          <div
            className="mx-auto mt-4 flex w-full max-w-5xl flex-1 items-center justify-center overflow-hidden rounded-2xl border border-cream/15 bg-navy"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="h-full max-h-[70svh] w-full">
              <GalleryMedia item={current} compact />
            </div>
          </div>

          <div
            className="mx-auto mt-4 flex w-full max-w-5xl items-center justify-center gap-3"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => step(-1)}
              className="btn border-cream/25 bg-transparent text-cream hover:bg-cream/10"
            >
              <ChevronLeft size={16} />
              Anterior
            </button>
            <span className="text-[11px] uppercase tracking-[0.14em] text-cream/55">
              {(openIndex ?? 0) + 1} / {GALLERY.length}
            </span>
            <button
              type="button"
              onClick={() => step(1)}
              className="btn border-cream/25 bg-transparent text-cream hover:bg-cream/10"
            >
              Próxima
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </>
  )
}
