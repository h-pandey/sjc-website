import { Mail, Phone } from 'lucide-react'
import { company } from '../../data/company'
import { useI18n } from '../../i18n/context'
import { Button, Reveal } from '../ui'

/** Amber closing call to action with the full contact details. */
export function ContactBand() {
  const { t } = useI18n()
  const c = t.home.cta

  const details: [string, string, string?][] = [
    [t.contact.phone, company.phone, company.phoneHref],
    [t.contact.email, company.email, `mailto:${company.email}`],
    [c.office, company.address],
    [t.contact.gstin, company.gstin],
  ]

  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <div className="relative grid gap-10 overflow-hidden rounded-[28px] bg-amber-500 p-[clamp(1.75rem,5vw,4rem)] text-ink lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
            <div className="relative">
              <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-extrabold leading-[1.02]">{c.title}</h2>
              <p className="mt-4 max-w-md text-[17px] leading-relaxed">{c.desc}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button href={company.phoneHref} variant="ink">
                  <Phone className="h-4 w-4" />
                  {c.call} {company.phone}
                </Button>
                <Button href={`mailto:${company.email}`} variant="outline">
                  <Mail className="h-4 w-4" />
                  {t.common.emailUs}
                </Button>
              </div>
            </div>
            <dl className="relative m-0 grid content-start gap-4">
              {details.map(([label, value, href]) => (
                <div key={label}>
                  <dt className="text-[13px] font-semibold opacity-75">{label}</dt>
                  <dd className="m-0 mt-0.5 text-[17px] font-bold [overflow-wrap:anywhere]">
                    {href ? (
                      <a href={href} className="underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            {/* Steel portal frame watermark */}
            <svg
              viewBox="0 0 200 200"
              fill="none"
              stroke="#13213a"
              strokeWidth="8"
              className="pointer-events-none absolute -bottom-10 -right-8 w-64 opacity-15"
              aria-hidden
            >
              <path d="M20 190V40h160v150M20 40l80-30 80 30M60 190V90h80v100M20 90h160M60 90l80 100M140 90l-80 100" />
            </svg>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
