import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowRight, RotateCcw } from 'lucide-react'
import clsx from 'clsx'
import { useI18n } from '../../i18n/context'
import { Button } from '../ui'
import type { PartKey, SceneController } from './erection-scene'

const PHASE2_TOTAL_MT = 4134

/** Card chips, in erection order; base plates are only reachable by tapping the model. */
const chipOrder: PartKey[] = ['columns', 'girders', 'trusses', 'beams', 'furnace', 'towers']

/** Tonnage shown on the part card (from the TSK Phase-II and CETP job records). */
const metric: Record<PartKey, string> = {
  columns: '600 MT',
  girders: '~600 MT',
  trusses: '450 MT',
  beams: '200 MT',
  furnace: '950 MT',
  towers: '978 MT',
  plates: '01',
}

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

export function Hero3D() {
  const { t } = useI18n()
  const h = t.home
  const s = h.scene

  const stageRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const tonRef = useRef<HTMLSpanElement>(null)
  const barRef = useRef<HTMLElement>(null)
  const ctrlRef = useRef<SceneController | null>(null)
  const doneRef = useRef(false)
  const [noGL, setNoGL] = useState(() => !hasWebGL())
  const [sel, setSel] = useState<PartKey | null>(null)
  // The part picked so far, for a scene that finishes loading after the pick.
  const selRef = useRef(sel)
  const reduced = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
  // Phase index, kept in React so the label follows the current language. It changes only a few times per build.
  const [phase, setPhase] = useState(() => (noGL || reduced ? s.phases.length - 1 : 0))
  // Tonnage for the screen-reader announcement, set once when the erection finishes (the HUD updates every frame).
  const [doneTonnes, setDoneTonnes] = useState<number | null>(null)

  useEffect(() => {
    if (noGL || !canvasRef.current || !stageRef.current) return
    let cancelled = false
    const canvas = canvasRef.current
    const stage = stageRef.current
    import('./erection-scene')
      .then(({ createErectionScene }) => {
        if (cancelled) return
        ctrlRef.current = createErectionScene({
          canvas,
          stage,
          reduced,
          onPick: setSel,
          onProgress: (tonnes, fraction, p) => {
            if (tonRef.current) tonRef.current.textContent = tonnes.toLocaleString('en-IN')
            if (barRef.current) barRef.current.style.width = `${fraction * 100}%`
            setPhase(p)
            const done = fraction >= 1
            if (done && !doneRef.current) setDoneTonnes(tonnes)
            doneRef.current = done
          },
        })
        ctrlRef.current.select(selRef.current)
      })
      .catch(() => setNoGL(true))
    return () => {
      cancelled = true
      ctrlRef.current?.dispose()
      ctrlRef.current = null
    }
  }, [noGL, reduced])

  useEffect(() => {
    selRef.current = sel
    ctrlRef.current?.select(sel)
  }, [sel])

  const part = sel ? s.parts[sel] : null
  const scrollToJobs = () =>
    document.getElementById('jobs')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })

  return (
    <section className="sky-gradient relative flex flex-col overflow-hidden lg:block lg:min-h-[min(100svh,960px)]">
      <div className="grid-overlay pointer-events-none absolute inset-0 opacity-70" />

      {/* Copy: top-left on open sky */}
      <div className="relative z-10 order-1 mx-auto w-full max-w-7xl px-6 pt-28 lg:pointer-events-none lg:absolute lg:inset-x-0 lg:top-0 lg:pt-36 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[600px] lg:pointer-events-auto"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-white/70 px-3.5 py-1.5 text-xs font-semibold text-amber-700 backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {h.activeBadge}
          </div>
          <h1 className="font-display text-[clamp(2rem,3.9vw,3.6rem)] font-extrabold leading-[1.02] text-ink">
            {h.heroTitle}
          </h1>
          <p className="mt-5 max-w-[470px] text-[17.5px] leading-relaxed text-[#2b3a52]">{h.heroSub}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button href="/contact">
              {h.requestQuote}
              <ArrowRight className="h-4 w-4 transition group-hover/btn:translate-x-0.5" />
            </Button>
            <Button variant="outline" onClick={scrollToJobs}>
              {h.viewProjects}
              <ArrowDown className="h-4 w-4" />
            </Button>
          </div>
        </motion.div>
      </div>

      {/* 3D stage */}
      <div
        ref={stageRef}
        className="relative order-2 h-[58vh] max-h-[620px] min-h-[360px] lg:absolute lg:inset-0 lg:h-auto lg:max-h-none"
      >
        {!noGL && (
          <canvas
            ref={canvasRef}
            className="block h-full w-full cursor-grab touch-pan-y active:cursor-grabbing"
            aria-label={s.label}
          />
        )}
        {noGL && (
          <figure className="absolute inset-3 m-0 overflow-hidden rounded-2xl border-8 border-white shadow-float lg:inset-auto lg:bottom-40 lg:right-[max(5vw,16px)] lg:top-28 lg:w-[min(42vw,560px)]">
            <img src="/gallery/column-erection.jpg" alt="" className="h-full w-full object-cover" />
            <figcaption className="absolute bottom-3 left-3 rounded-md bg-white px-2.5 py-1 text-[13px] font-semibold text-ink">
              {s.fallbackCaption}
            </figcaption>
          </figure>
        )}

        {/* HUD: tonnage climbing as the structure goes up */}
        <div
          className="absolute bottom-3 left-3 z-10 rounded-2xl border border-edge bg-white/85 px-3 py-2.5 shadow-lift backdrop-blur-md sm:px-4 sm:py-3 lg:bottom-7 lg:left-[max(5vw,16px)] lg:w-[330px] lg:px-5 lg:py-4"
        >
          <div className="hidden text-[13px] text-ink-2 lg:block">{s.tonnageLabel}</div>
          <div className="font-display mt-0.5 whitespace-nowrap text-[28px] font-extrabold tabular-nums text-ink lg:text-[40px]">
            <span ref={tonRef}>{noGL || reduced ? PHASE2_TOTAL_MT.toLocaleString('en-IN') : '0'}</span>{' '}
            <small className="text-[0.45em] text-amber-700">MT</small>
          </div>
          {!noGL && (
            <div className="my-2 hidden h-1.5 overflow-hidden rounded-full bg-sand-2 lg:block">
              <b
                ref={barRef}
                className="block h-full w-0 bg-gradient-to-r from-amber-500 to-orange-600"
                style={reduced ? { width: '100%' } : undefined}
              />
            </div>
          )}
          <div className="flex items-center justify-between gap-3 text-sm">
            <span className="font-semibold text-ink">{s.phases[phase] ?? ''}</span>
            {!noGL && !reduced && (
              <button
                type="button"
                onClick={() => ctrlRef.current?.rebuild()}
                className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-ink bg-white px-3 py-1 text-[13px] font-semibold text-ink transition hover:bg-ink hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                {s.rebuild}
              </button>
            )}
          </div>
        </div>

        <div className="sr-only" aria-live="polite">
          {doneTonnes !== null && `${s.phases[s.phases.length - 1]}: ${doneTonnes.toLocaleString('en-IN')} MT`}
        </div>

        {!noGL && (
          <div className="pointer-events-none absolute bottom-9 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-full bg-white/75 px-3.5 py-1.5 text-[13px] text-ink-2 backdrop-blur xl:block">
            {s.hint}
          </div>
        )}
      </div>

      {/* Part card: what each member stands for */}
      <aside className="relative z-10 order-3 mx-6 mb-8 mt-4 rounded-2xl border border-edge bg-white p-5 shadow-float lg:absolute lg:bottom-7 lg:right-[max(5vw,16px)] lg:m-0 lg:w-[370px]">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-2xl font-extrabold text-ink">{part ? part.t : s.cardTitle}</h3>
          <span className="font-display whitespace-nowrap text-xl font-extrabold text-amber-700">
            {sel ? metric[sel] : s.cardCount}
          </span>
        </div>
        <div className="mt-1 text-[15px] font-semibold text-ink">{part ? part.h : s.cardHint}</div>
        <p className="mt-1.5 min-h-[46px] text-[15px] leading-snug text-ink-2">{part ? part.f : s.cardBody}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {chipOrder.map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={sel === k}
              onClick={() => setSel(k)}
              className={clsx(
                'min-h-[34px] rounded-full border px-3 text-[13px] font-medium transition',
                sel === k ? 'border-amber-500 bg-amber-500 font-bold text-ink' : 'border-edge bg-sand text-ink hover:border-amber-500',
              )}
            >
              {s.parts[k].t}
            </button>
          ))}
        </div>
      </aside>
    </section>
  )
}
