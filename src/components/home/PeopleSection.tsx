import { ArrowRight } from 'lucide-react'
import { useI18n } from '../../i18n/context'
import { Button, Reveal, SectionHeading } from '../ui'

/** Monogram initials for t.about.leaders, in the same order. */
const initials = ['YN', 'SR', 'NC']

export function PeopleSection() {
  const { t } = useI18n()
  const p = t.home.people
  const a = t.about

  return (
    <section className="bg-white py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <SectionHeading subtitle={p.eyebrow} title={p.title} description={p.desc} />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {a.leaders.map((person, i) => (
            <Reveal key={person.name} delay={i * 0.08} className="h-full">
              <div className="flex h-full gap-5 rounded-2xl border border-edge bg-sand/50 p-6 transition hover:border-amber-500/70">
                <div className="font-display grid h-[72px] w-[72px] shrink-0 place-items-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#fcd34d,#f59e0b_55%,#ea580c)] text-2xl font-extrabold text-ink shadow-[0_10px_24px_-14px_rgb(217_119_6/0.9)]">
                  {initials[i] ?? person.name[0]}
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold leading-tight text-ink">{person.name}</h3>
                  <div className="mb-2 mt-0.5 text-sm font-bold text-amber-700">{person.role}</div>
                  <p className="text-[15px] leading-relaxed text-ink-2">{person.bio}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {[
            [a.mission, a.missionText],
            [a.vision, a.visionText],
          ].map(([label, text]) => (
            <Reveal key={label}>
              <div className="border-t-2 border-ink pt-5">
                <h3 className="text-[15px] font-bold text-amber-700">{label}</h3>
                <p className="font-display mt-2 text-[clamp(1.25rem,2.2vw,1.75rem)] font-bold leading-snug text-ink">
                  {text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <Button href="/about" variant="outline">
            {p.more}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
