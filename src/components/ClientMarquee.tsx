import { Fragment } from 'react'
import { clients } from '../data/company'
import { useI18n } from '../i18n/context'

/** A small I-beam section, used as the separator between client names. */
function Ibeam() {
  return (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0 text-amber-600" fill="currentColor" aria-hidden>
      <path d="M2 2h12v3H9.5v6H14v3H2v-3h4.5V5H2z" />
    </svg>
  )
}

export function ClientMarquee() {
  const { t } = useI18n()
  const items = [...clients, ...clients]

  return (
    <section className="overflow-hidden border-y border-edge bg-white py-7">
      <p className="mb-5 text-center text-[11px] font-bold uppercase tracking-[0.25em] text-ink-2">{t.home.clientsLabel}</p>
      <div className="marquee-pause relative flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
        <div className="marquee-track flex shrink-0 items-center gap-10 px-5">
          {items.map((c, i) => (
            <Fragment key={`${c}-${i}`}>
              <span className="font-display whitespace-nowrap text-lg font-bold text-ink/80">{c}</span>
              <Ibeam />
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  )
}
