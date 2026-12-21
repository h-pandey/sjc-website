import { useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import clsx from 'clsx'
import { tskPhase2Jobs } from '../../data/company'
import { areaColour } from '../../data/services'
import { useI18n } from '../../i18n/context'
import { Reveal, SectionHeading } from '../ui'

/** "TSK Phase-II, taken apart": the seven jobs as a stack of slabs sized by tonnage. */
export function Phase2Stack() {
  const { t } = useI18n()
  const p = t.home.phase2
  const jobs = t.projects.phase2Jobs.map((j, i) => ({ ...j, tonnage: tskPhase2Jobs[i]?.tonnage ?? 0 }))
  const total = jobs.reduce((a, j) => a + j.tonnage, 0)
  const max = Math.max(...jobs.map((j) => j.tonnage))
  const [on, setOn] = useState(-1)
  const wrap = useRef<HTMLDivElement>(null)
  const open = useInView(wrap, { once: true, amount: 0.35 })
  const locations = [...new Set(tskPhase2Jobs.map((j) => j.location))]

  return (
    <section id="jobs" className="scroll-mt-24 py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            subtitle={p.eyebrow}
            title={p.title}
            description={p.desc.replace('{total}', total.toLocaleString('en-IN'))}
          />
        </Reveal>

        <div ref={wrap} className={clsx('mt-12 grid items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]', open && 'iso-open')}>
          <div>
            <div className="grid h-[300px] place-items-center pt-[120px] [perspective:1600px] sm:h-[420px] sm:pt-[160px] lg:h-[500px] lg:pt-[190px]">
              <div className="iso-stack">
                {jobs.map((j, i) => {
                  const s = 120 + j.tonnage * 0.16
                  return (
                    <div
                      key={j.activity}
                      className={clsx('iso-slab cursor-pointer', on === i && 'is-on')}
                      onClick={() => setOn(i)}
                      style={{
                        ['--i' as string]: i,
                        width: s,
                        height: s * 0.72,
                        left: -s / 2,
                        top: -s * 0.36,
                        background: areaColour[tskPhase2Jobs[i]?.location ?? ''] ?? '#9c3d27',
                      }}
                    />
                  )
                })}
              </div>
            </div>
            <div className="mt-4 flex flex-wrap justify-center gap-4 text-sm text-ink-2">
              {locations.map((loc) => (
                <span key={loc} className="inline-flex items-center gap-1.5">
                  <i className="inline-block h-3 w-3 rounded-sm" style={{ background: areaColour[loc] }} />
                  {loc}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-2" onMouseLeave={() => setOn(-1)}>
            {jobs.map((j, i) => (
              <button
                key={j.activity}
                type="button"
                onMouseEnter={() => setOn(i)}
                onFocus={() => setOn(i)}
                onClick={() => setOn(i)}
                className={clsx(
                  'grid grid-cols-[minmax(0,1fr)_92px] items-center gap-x-4 gap-y-1 rounded-xl border bg-white px-4 py-3 text-left transition sm:grid-cols-[max-content_minmax(0,1fr)_150px]',
                  on === i ? 'border-amber-500 shadow-[inset_4px_0_0_var(--color-amber-500)]' : 'border-edge hover:border-amber-500',
                )}
              >
                <span className="col-span-full whitespace-nowrap text-[13px] text-ink-2 sm:col-span-1">{j.period}</span>
                <span>
                  <b className="block text-[15px] font-semibold leading-snug text-ink">{j.activity}</b>
                  <small className="text-[13px] text-ink-2">{j.location}, Tata Steel Kalinganagar</small>
                </span>
                <span className="grid justify-items-end gap-1">
                  <span className="font-display whitespace-nowrap text-lg font-extrabold text-ink">
                    {j.tonnage.toLocaleString('en-IN')} MT
                  </span>
                  <i className="block h-1.5 w-full overflow-hidden rounded-full bg-sand-2">
                    <u className="block h-full bg-oxide" style={{ width: `${(j.tonnage / max) * 100}%` }} />
                  </i>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
