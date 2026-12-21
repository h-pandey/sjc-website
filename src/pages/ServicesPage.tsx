import { useI18n } from '../i18n/context'
import { PageHero, Reveal, SectionHeading } from '../components/ui'
import { ServiceIcon } from '../components/ServiceIcon'
import { ProcessSection } from '../components/home/ProcessSection'
import { serviceImages } from '../data/services'

export function ServicesPage() {
  const { t } = useI18n()
  const s = t.services

  return (
    <>
      <PageHero
        eyebrow={s.hero.eyebrow}
        title={s.hero.title}
        description={s.hero.desc}
        image="/gallery/crane-girder-erection.jpg"
      />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* 8 cards, each with a photo: 2 rows of 4 on wide screens, 2 per row below that. */}
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {s.items.map((item, i) => (
              <Reveal key={item.title} delay={(i % 4) * 0.06} className="h-full">
                <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-edge bg-white shadow-lift transition duration-300 hover:-translate-y-0.5 hover:border-amber-500/70">
                  <div className="relative aspect-[4/3] overflow-hidden bg-sand-2">
                    <img
                      src={serviceImages[i]}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <span className="font-display absolute left-3 top-3 rounded-md bg-white/90 px-2 py-0.5 text-xs font-extrabold text-ink">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col gap-2.5 p-6">
                    <ServiceIcon index={i} className="h-11 w-11" />
                    <h3 className="font-display text-xl font-bold leading-tight text-ink">{item.title}</h3>
                    <p className="flex-1 text-[15px] leading-relaxed text-ink-2">{item.desc}</p>
                    <div className="text-[13px] font-semibold text-amber-700">{s.areas[i]}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="hazard-rail opacity-85" />
      </div>

      <ProcessSection />

      <section className="border-t border-edge bg-sand-2 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <SectionHeading subtitle={s.coverage.eyebrow} title={s.coverage.title} />
          </Reveal>
          <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {s.plantAreas.map((area, i) => (
              <Reveal key={area} delay={(i % 4) * 0.05}>
                <div className="group relative overflow-hidden rounded-2xl border border-edge bg-white px-5 py-7 transition hover:-translate-y-0.5 hover:border-amber-500">
                  <span className="font-display absolute right-4 top-3 text-xs font-extrabold text-amber-700/60">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="font-display text-lg font-bold text-ink">{area}</span>
                  <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-amber-500 transition group-hover:scale-x-100" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
