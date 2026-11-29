import { useI18n } from '../i18n/context'
import { PageHero, Reveal, Card, SectionHeading } from '../components/ui'
import {
  Layers,
  Construction,
  GitBranch,
  Cog,
  Users,
  Wrench,
  Package,
  ShieldCheck,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

const icons: LucideIcon[] = [
  Layers,
  Construction,
  GitBranch,
  Cog,
  Users,
  Wrench,
  Package,
  ShieldCheck,
]

// One of SJC's own site photos per service, in the same order as services.items.
// (The client's stock illustrations carried alamy/shutterstock watermarks, so they are not used.)
const images = [
  '/gallery/image13.jpeg', // Structural Fabrication
  '/gallery/column-erection.jpg', // Erection & Alignment
  '/gallery/image12.jpeg', // Pipelines & Ducting
  '/gallery/image11.jpeg', // Equipment Erection
  '/gallery/image23.jpeg', // Manpower Supply
  '/gallery/erection-work-sms-site.jpg', // Maintenance & Shutdowns
  '/gallery/image9.jpeg', // General Order Supply
  '/gallery/image14.jpeg', // Safety & Quality
]

export function ServicesPage() {
  const { t } = useI18n()
  const s = t.services

  return (
    <>
      <PageHero eyebrow={s.hero.eyebrow} title={s.hero.title} description={s.hero.desc} />

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* 8 cards, each with a photo: 2 rows of 4 on wide screens, 2 per row below that. */}
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {s.items.map((item, i) => {
              const Icon = icons[i] ?? Layers
              return (
                <Reveal key={item.title} delay={(i % 4) * 0.06}>
                  <Card className="group flex h-full flex-col overflow-hidden">
                    <div className="relative -mx-6 -mt-6 mb-5 aspect-[4/3] overflow-hidden bg-steel-800">
                      {images[i] && (
                        <img
                          src={images[i]}
                          alt=""
                          loading="lazy"
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-steel-950/80 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-4 flex h-11 w-11 items-center justify-center rounded-xl bg-steel-950/80 text-amber-500 ring-1 ring-white/10 backdrop-blur">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>
                    <h3 className="font-display text-xl font-bold text-white">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-400">{item.desc}</p>
                  </Card>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-white/8 bg-steel-900/40 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              subtitle={s.coverage.eyebrow}
              title={s.coverage.title}
              align="center"
            />
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {s.plantAreas.map((area, i) => (
              <Reveal key={area} delay={i * 0.05}>
                <div className="rounded-xl border border-white/8 bg-white/[0.02] px-6 py-8 text-center transition hover:border-amber-500/30">
                  <span className="font-display text-lg font-semibold text-white">{area}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
