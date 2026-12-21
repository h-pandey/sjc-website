import { useEffect, useRef } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useI18n } from '../../i18n/context'
import { serviceImages } from '../../data/services'
import { ServiceIcon } from '../ServiceIcon'
import { Button, Reveal, SectionHeading } from '../ui'

/** "Eight trades on one plant floor": a horizontally draggable row of service cards. */
export function ServicesFloor() {
  const { t } = useI18n()
  const f = t.home.floor
  const track = useRef<HTMLDivElement>(null)

  // Mouse drag to scroll (touch and trackpads scroll natively).
  useEffect(() => {
    const el = track.current
    if (!el) return
    let start: { x: number; left: number } | null = null
    let moved = false
    const down = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return
      // Drag only from a card. A press on the track itself is on its padding, a gap or the
      // native scrollbar (including macOS overlay scrollbars): leave those to the browser.
      if (e.target === el) return
      start = { x: e.clientX, left: el.scrollLeft }
      moved = false
      el.setPointerCapture(e.pointerId)
    }
    const move = (e: PointerEvent) => {
      if (!start) return
      const dx = e.clientX - start.x
      if (Math.abs(dx) > 4) {
        moved = true
        el.style.scrollSnapType = 'none'
        el.style.cursor = 'grabbing'
      }
      el.scrollLeft = start.left - dx
    }
    const up = (e: PointerEvent) => {
      if (!start) return
      if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId)
      start = null
      el.style.scrollSnapType = ''
      el.style.cursor = ''
    }
    const click = (e: MouseEvent) => {
      if (moved) {
        e.preventDefault()
        e.stopPropagation()
        moved = false
      }
    }
    el.addEventListener('pointerdown', down)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    el.addEventListener('click', click, true)
    return () => {
      el.removeEventListener('pointerdown', down)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      el.removeEventListener('click', click, true)
    }
  }, [])

  const scroll = (dir: number) => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    track.current?.scrollBy({ left: dir * 340, behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <section className="bg-sand-2 py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            subtitle={f.eyebrow}
            title={f.title}
            description={f.desc}
            action={
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => scroll(-1)}
                  aria-label={f.prev}
                  className="grid h-12 w-12 place-items-center rounded-full border-[1.5px] border-ink bg-white text-ink transition hover:bg-ink hover:text-white"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => scroll(1)}
                  aria-label={f.next}
                  className="grid h-12 w-12 place-items-center rounded-full border-[1.5px] border-ink bg-white text-ink transition hover:bg-ink hover:text-white"
                >
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            }
          />
        </Reveal>
      </div>

      <div
        ref={track}
        className="mx-auto mt-10 flex max-w-7xl cursor-grab snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-6 pt-2 [scrollbar-width:thin] lg:px-8"
      >
        {t.services.items.map((s, i) => (
          <article
            key={s.title}
            className="group flex w-[min(80vw,310px)] shrink-0 snap-start select-none flex-col overflow-hidden rounded-2xl border border-edge bg-white shadow-lift transition duration-300 hover:-translate-y-1 hover:shadow-float"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-sand-2">
              <img
                src={serviceImages[i]}
                alt=""
                draggable={false}
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <span className="font-display absolute left-3 top-3 rounded-md bg-white/90 px-2 py-0.5 text-xs font-extrabold text-ink">
                {String(i + 1).padStart(2, '0')}
              </span>
            </div>
            <div className="flex flex-1 flex-col gap-2.5 p-5">
              <ServiceIcon index={i} className="h-11 w-11" />
              <h3 className="font-display text-xl font-bold leading-tight text-ink">{s.title}</h3>
              <p className="flex-1 text-[15px] leading-relaxed text-ink-2">{s.desc}</p>
              <div className="text-[13px] font-semibold text-amber-700">{t.services.areas[i]}</div>
            </div>
          </article>
        ))}
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="hazard-rail opacity-85" />
        <div className="mt-8">
          <Button href="/services" variant="outline">
            {f.allLink}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}
