import { ArrowRight } from 'lucide-react'
import { stats } from '../data/company'
import { galleryItems } from '../data/gallery'
import { useI18n } from '../i18n/context'
import { Button, Reveal, SectionHeading } from '../components/ui'
import { useCountUp } from '../components/useCountUp'
import { GalleryGrid } from '../components/Gallery'
import { ClientMarquee } from '../components/ClientMarquee'
import { Hero3D } from '../components/home/Hero3D'
import { ServicesFloor } from '../components/home/ServicesFloor'
import { Phase2Stack } from '../components/home/Phase2Stack'
import { RunningNow } from '../components/home/RunningNow'
import { PeopleSection } from '../components/home/PeopleSection'
import { AwardsBand } from '../components/home/AwardsBand'
import { ContactBand } from '../components/home/ContactBand'

function BigStat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { ref, count } = useCountUp(value)
  return (
    <div ref={ref} className="border-b border-edge py-6 pr-4 sm:border-b-0 sm:border-r sm:last:border-r-0">
      <div className="font-display whitespace-nowrap text-[clamp(2.6rem,5.4vw,4.75rem)] font-extrabold leading-none text-ink tabular-nums">
        {count.toLocaleString('en-IN')}
        <em className="text-[0.5em] not-italic text-amber-700">{suffix}</em>
      </div>
      <span className="mt-3 block text-[15px] text-ink-2">{label}</span>
    </div>
  )
}

export function HomePage() {
  const { t } = useI18n()
  const h = t.home

  return (
    <>
      <Hero3D />

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-2 border-t-2 border-ink lg:grid-cols-4">
            {stats.map((s, i) => (
              <BigStat key={s.label} value={s.value} suffix={s.suffix} label={h.stats[i]?.label ?? s.label} />
            ))}
          </div>
        </div>
      </section>

      <ClientMarquee />
      <ServicesFloor />
      <Phase2Stack />
      <RunningNow />

      <section className="border-t border-edge bg-white py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              subtitle={h.gallery.eyebrow}
              title={h.gallery.title}
              description={h.gallery.desc}
              action={
                <Button href="/gallery" variant="outline">
                  {h.gallery.cta}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              }
            />
          </Reveal>
          <div className="mt-12">
            <GalleryGrid
              items={galleryItems.slice(0, 6)}
              columns={3}
              categoryLabels={{
                project: t.gallery.filters.project,
                safety: t.gallery.filters.safety,
                team: t.gallery.filters.team,
                award: t.gallery.filters.award,
              }}
            />
          </div>
        </div>
      </section>

      <PeopleSection />
      <AwardsBand />
      <ContactBand />
    </>
  )
}
