import { ArrowRight, Factory } from 'lucide-react'
import clsx from 'clsx'
import { activeProjects } from '../../data/company'
import { progressPercent } from '../../data/services'
import { useI18n } from '../../i18n/context'
import { Button, Reveal } from '../ui'

/** "Running now" (live progress meters) beside "Plants we have built in". */
export function RunningNow() {
  const { t } = useI18n()
  const r = t.home.running

  return (
    <section className="pb-24 lg:pb-28">
      <div className="mx-auto grid max-w-7xl gap-5 px-6 lg:grid-cols-2 lg:px-8">
        <Reveal className="h-full">
          <div className="h-full rounded-2xl border border-edge bg-white p-6 shadow-lift">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-display text-2xl font-extrabold text-ink">{r.title}</h3>
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
            </div>
            <div className="mt-3">
              {t.projects.active.map((a, i) => {
                const pct = progressPercent(activeProjects[i]?.progress ?? '')
                const ton = activeProjects[i]?.tonnage
                return (
                  <div key={a.area} className="grid gap-1.5 border-t border-sand-2 py-3">
                    <div className="flex justify-between gap-3 text-[15px]">
                      <b className="font-semibold text-ink">{a.area}</b>
                      <span className="whitespace-nowrap text-[13px] font-bold text-emerald-700">
                        {pct === 100 ? r.complete : a.progress}
                      </span>
                    </div>
                    <small className="text-[13px] text-ink-2">
                      {a.location} · {a.scope}
                      {ton && ton !== '—' ? ` · ${ton}` : ''}
                    </small>
                    <div className="h-1.5 overflow-hidden rounded-full bg-sand-2">
                      <u
                        className={clsx('block h-full', pct < 0 ? 'meter-live w-full' : 'bg-emerald-600')}
                        style={pct < 0 ? undefined : { width: `${pct}%` }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="h-full">
          <div className="flex h-full flex-col rounded-2xl border border-edge bg-white p-6 shadow-lift">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-display text-2xl font-extrabold text-ink">{r.built}</h3>
              <Factory className="h-6 w-6 text-amber-700" />
            </div>
            <div className="mt-3 flex-1">
              {t.projects.legacyItems.map((l) => (
                <div
                  key={l.location}
                  className="grid gap-1 border-t border-sand-2 py-2.5 text-sm sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)] sm:gap-3"
                >
                  <b className="font-semibold text-ink">{l.location}</b>
                  <span className="text-ink-2">{l.scope}</span>
                </div>
              ))}
            </div>
            <div className="mt-4">
              <Button href="/projects" variant="outline">
                {r.fullHistory}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
