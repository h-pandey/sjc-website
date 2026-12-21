import { awardImages } from '../data/gallery'
import { useI18n } from '../i18n/context'
import { PageHero, Reveal, Card, SectionHeading } from '../components/ui'
import { GalleryGrid } from '../components/Gallery'
import { Award, ShieldCheck, Star, Trophy } from 'lucide-react'

export function AwardsPage() {
  const { t } = useI18n()
  const a = t.awards

  const years = [...new Set(a.items.map((i) => i.year))].sort((x, y) => y.localeCompare(x))

  return (
    <>
      <PageHero eyebrow={a.hero.eyebrow} title={a.hero.title} description={a.hero.desc} image="/awards/narf-excellence-award-2026.jpg" />

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <Reveal>
              <Card className="h-full text-center">
                <ShieldCheck className="mx-auto h-8 w-8 text-emerald-700" />
                <div className="font-display mt-4 text-2xl font-bold text-ink">{t.iso.name}</div>
                <p className="mt-2 text-sm text-ink-2">{t.iso.system}</p>
                <p className="mt-2 text-xs text-ink-2">{t.iso.scope}</p>
              </Card>
            </Reveal>
            <Reveal>
              <Card className="h-full text-center">
                <Star className="mx-auto h-8 w-8 text-amber-700" />
                <div className="font-display mt-4 text-3xl font-bold text-ink">4-Star</div>
                <p className="mt-2 text-sm text-ink-2">{a.highlights.safety}</p>
              </Card>
            </Reveal>
            <Reveal delay={0.08}>
              <Card className="h-full text-center">
                <Trophy className="mx-auto h-8 w-8 text-amber-700" />
                <div className="font-display mt-4 text-3xl font-bold text-ink">2×</div>
                <p className="mt-2 text-sm text-ink-2">{a.highlights.msme}</p>
              </Card>
            </Reveal>
            <Reveal delay={0.16}>
              <Card className="h-full text-center">
                <Award className="mx-auto h-8 w-8 text-amber-700" />
                <div className="font-display mt-4 text-3xl font-bold text-ink">{a.items.length}</div>
                <p className="mt-2 text-sm text-ink-2">{a.highlights.total}</p>
              </Card>
            </Reveal>
          </div>

          <Reveal>
            <SectionHeading subtitle={a.certificates.eyebrow} title={a.certificates.title} />
          </Reveal>
          <div className="mb-16 mt-12">
            <GalleryGrid
              items={awardImages}
              columns={3}
              categoryLabels={{
                project: t.gallery.filters.project,
                safety: t.gallery.filters.safety,
                team: t.gallery.filters.team,
                award: t.gallery.filters.award,
              }}
            />
          </div>

          {years.map((year) => (
            <div key={year} className="mb-16">
              <Reveal>
                <h2 className="font-display mb-8 text-2xl font-bold text-amber-700">{year}</h2>
              </Reveal>
              <div className="grid gap-4 sm:grid-cols-2">
                {a.items
                  .filter((item) => item.year === year)
                  .map((item, i) => (
                    <Reveal key={item.title} delay={i * 0.06}>
                      <Card className="flex items-start gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500/15">
                          <Award className="h-5 w-5 text-amber-700" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-ink">{item.title}</h3>
                          <p className="mt-1 text-sm text-ink-2">{item.org}</p>
                        </div>
                      </Card>
                    </Reveal>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
