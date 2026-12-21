import { ArrowRight, ShieldCheck } from 'lucide-react'
import { useI18n } from '../../i18n/context'
import { Button, Reveal, SectionHeading } from '../ui'

/** "Recognised on site and off it": trophy photo, ISO badge and the awards list by year. */
export function AwardsBand() {
  const { t } = useI18n()
  const h = t.home.awards
  const items = t.awards.items
  const years = [...new Set(items.map((i) => i.year))].sort((x, y) => y.localeCompare(x))

  return (
    <section className="bg-sand-2 py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            subtitle={h.eyebrow}
            title={h.title}
            description={h.desc.replace('{count}', String(items.length))}
            action={
              <Button href="/awards" variant="outline">
                {h.link}
                <ArrowRight className="h-4 w-4" />
              </Button>
            }
          />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_repeat(3,minmax(0,1fr))]">
          <Reveal className="sm:col-span-full lg:col-span-1">
            <figure className="relative m-0 h-full min-h-[300px] overflow-hidden rounded-2xl border-[6px] border-white shadow-float">
              <img
                src="/awards/india-awards-trophies.jpg"
                alt={t.awards.hero.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <figcaption className="absolute inset-x-3 bottom-3 flex items-center gap-2 rounded-xl bg-white/95 px-3 py-2 text-[13px] font-semibold text-ink">
                <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" />
                {t.iso.badge}
              </figcaption>
            </figure>
          </Reveal>
          {years.map((year, yi) => (
            <Reveal key={year} delay={yi * 0.08}>
              <h3 className="font-display mb-3 text-[44px] font-extrabold leading-none text-oxide">{year}</h3>
              <div className="grid gap-2">
                {items
                  .filter((i) => i.year === year)
                  .map((i) => (
                    <div key={i.title} className="rounded-xl border border-edge bg-white px-4 py-3">
                      <b className="block text-[15px] font-semibold leading-snug text-ink">{i.title}</b>
                      <span className="text-[13px] text-ink-2">{i.org}</span>
                    </div>
                  ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
