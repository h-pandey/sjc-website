import { useI18n } from '../i18n/context'
import { PageHero, Reveal, Card, SectionHeading } from '../components/ui'
import { Target, Eye } from 'lucide-react'

export function AboutPage() {
  const { t } = useI18n()
  const a = t.about

  return (
    <>
      <PageHero eyebrow={a.hero.eyebrow} title={a.hero.title} description={a.hero.desc} image="/gallery/best-performer-awards.jpg" />

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-16 lg:grid-cols-2">
            <Reveal>
              <div className="mb-8 overflow-hidden rounded-2xl border border-edge">
                <img
                  src="/gallery/image15.jpeg"
                  alt="Shree Jagannath Construction team"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <h2 className="font-display text-2xl font-bold text-ink">{a.historyTitle}</h2>
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-ink-2">
                {a.history.map((para) => (
                  <p key={para.slice(0, 40)}>{para}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="space-y-6">
                <Card>
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500/15 text-amber-700">
                      <Target className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-ink">{a.mission}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-2">{a.missionText}</p>
                    </div>
                  </div>
                </Card>
                <Card>
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500/15 text-amber-700">
                      <Eye className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-ink">{a.vision}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-2">{a.visionText}</p>
                    </div>
                  </div>
                </Card>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-y border-edge bg-sand-2 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <SectionHeading subtitle={a.hero.eyebrow} title={a.milestones} align="center" />
          </Reveal>
          <div className="relative mt-16">
            <div className="absolute left-4 top-0 hidden h-full w-px bg-gradient-to-b from-amber-500/50 via-edge to-transparent lg:left-1/2 lg:block" />
            <div className="space-y-12">
              {a.timeline.map((item, i) => (
                <Reveal key={item.year} delay={i * 0.08}>
                  <div
                    className={`relative flex flex-col gap-4 lg:flex-row lg:items-center ${
                      i % 2 === 0 ? 'lg:flex-row-reverse' : ''
                    }`}
                  >
                    <div className="hidden lg:block lg:w-1/2" />
                    <div className="absolute left-4 hidden h-3 w-3 -translate-x-1/2 rounded-full border-2 border-amber-500 bg-white lg:left-1/2 lg:block" />
                    <div className="lg:w-1/2 lg:px-12">
                      <Card>
                        <span className="font-display text-sm font-bold text-amber-700">
                          {item.year}
                        </span>
                        <h3 className="mt-2 font-display text-lg font-semibold text-ink">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm text-ink-2">{item.detail}</p>
                      </Card>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <SectionHeading subtitle={t.home.people.eyebrow} title={a.leadership} align="center" />
          </Reveal>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:mx-auto lg:max-w-6xl lg:grid-cols-3">
            {a.leaders.map((person, i) => (
              <Reveal key={person.name} delay={i * 0.1}>
                <Card className="h-full text-center">
                  <div className="font-display mx-auto grid h-20 w-20 place-items-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#fcd34d,#f59e0b_55%,#ea580c)] text-2xl font-extrabold text-ink shadow-[0_10px_24px_-14px_rgb(217_119_6/0.9)]">
                    {['YN', 'SR', 'NC'][i] ?? person.name[0]}
                  </div>
                  <h3 className="font-display mt-4 text-xl font-bold text-ink">{person.name}</h3>
                  <p className="text-sm font-bold text-amber-700">{person.role}</p>
                  <p className="mt-4 text-sm leading-relaxed text-ink-2">{person.bio}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
