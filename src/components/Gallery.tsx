import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react'
import clsx from 'clsx'
import type { GalleryItem } from '../data/gallery'
import { useI18n } from '../i18n/context'
import { Reveal } from './ui'

const chip: Record<GalleryItem['category'], string> = {
  project: 'bg-amber-500 text-ink',
  safety: 'bg-emerald-600 text-white',
  team: 'bg-sky-700 text-white',
  award: 'bg-oxide text-white',
}

export function GalleryGrid({
  items,
  columns = 3,
  categoryLabels,
}: {
  items: GalleryItem[]
  columns?: 2 | 3 | 4
  categoryLabels?: Record<GalleryItem['category'], string>
}) {
  const { t } = useI18n()
  const [active, setActive] = useState<number | null>(null)

  useEffect(() => {
    if (active === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null)
      if (e.key === 'ArrowLeft') setActive((i) => (i === null ? null : (i - 1 + items.length) % items.length))
      if (e.key === 'ArrowRight') setActive((i) => (i === null ? null : (i + 1) % items.length))
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [active, items.length])

  const gridCols = {
    2: 'sm:grid-cols-2',
    3: 'sm:grid-cols-2 lg:grid-cols-3',
    4: 'sm:grid-cols-2 lg:grid-cols-4',
  }

  const prev = () => setActive((i) => (i === null ? null : (i - 1 + items.length) % items.length))
  const next = () => setActive((i) => (i === null ? null : (i + 1) % items.length))

  return (
    <>
      <div className={clsx('grid gap-5', gridCols[columns])}>
        {items.map((item, i) => (
          <Reveal key={item.src} delay={(i % columns) * 0.06}>
            <button
              type="button"
              onClick={() => setActive(i)}
              className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl border-[6px] border-white bg-sand-2 shadow-lift transition duration-300 hover:-translate-y-1 hover:shadow-float focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-amber-700"
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
              <p className="absolute inset-x-0 bottom-0 p-4 text-left text-[13px] font-semibold leading-snug text-white">
                {item.caption}
              </p>
              <span
                className={clsx(
                  'absolute left-3 top-3 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider',
                  chip[item.category],
                )}
              >
                {categoryLabels?.[item.category] ?? item.category}
              </span>
              <span className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-white/90 text-ink opacity-0 transition group-hover:opacity-100">
                <Expand className="h-4 w-4" />
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-navy/95 p-4 backdrop-blur-sm"
            onClick={() => setActive(null)}
            role="dialog"
            aria-modal="true"
            aria-label={items[active].caption}
          >
            <span className="absolute left-5 top-5 font-display text-sm font-bold text-white/70 tabular-nums">
              {active + 1} / {items.length}
            </span>
            <button
              type="button"
              className="absolute right-4 top-4 rounded-full bg-white/10 p-2.5 text-white hover:bg-white/20"
              onClick={() => setActive(null)}
              aria-label={t.common.close}
              autoFocus
            >
              <X className="h-6 w-6" />
            </button>
            <button
              type="button"
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2.5 text-white hover:bg-amber-500 hover:text-ink sm:left-5"
              onClick={(e) => {
                e.stopPropagation()
                prev()
              }}
              aria-label={t.common.previous}
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2.5 text-white hover:bg-amber-500 hover:text-ink sm:right-5"
              onClick={(e) => {
                e.stopPropagation()
                next()
              }}
              aria-label={t.common.next}
            >
              <ChevronRight className="h-6 w-6" />
            </button>
            <motion.div
              key={active}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="max-h-[85vh] max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={items[active].src}
                alt={items[active].alt}
                className="max-h-[75vh] w-full rounded-xl border-[6px] border-white object-contain"
              />
              <p className="mt-4 text-center text-sm font-medium text-white/85">{items[active].caption}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
