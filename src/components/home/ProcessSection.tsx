import { useI18n } from '../../i18n/context'
import { Reveal, SectionHeading } from '../ui'

/** "How we work": the four steps from mobilisation to handover, laid out along a steel rail. */
export function ProcessSection() {
  const { t } = useI18n()

  return (
    <section className="py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <SectionHeading subtitle={t.process.eyebrow} title={t.process.title} />
        </Reveal>
        <div className="relative mt-14">
          <div className="hazard-rail absolute left-0 right-0 top-7 hidden opacity-80 lg:block" />
          <ol className="relative m-0 grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {t.process.steps.map((step, i) => (
              <Reveal key={step.step} delay={i * 0.08}>
                <li className="h-full">
                  <div className="font-display relative z-10 grid h-14 w-14 place-items-center rounded-full border-4 border-sand bg-ink text-lg font-extrabold text-amber-400 shadow-lift">
                    {step.step}
                  </div>
                  <div className="mt-5 h-[calc(100%-4.75rem)] rounded-2xl border border-edge bg-white p-5 shadow-lift">
                    <h3 className="font-display text-xl font-bold text-ink">{step.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{step.desc}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
