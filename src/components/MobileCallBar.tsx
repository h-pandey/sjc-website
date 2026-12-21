import { Phone } from 'lucide-react'
import { company } from '../data/company'
import { useI18n } from '../i18n/context'

export function MobileCallBar() {
  const { t } = useI18n()

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-edge bg-white/90 px-4 py-3 shadow-[0_-10px_30px_-24px_rgb(19_33_58/0.6)] backdrop-blur-xl lg:hidden">
      <div className="flex gap-3">
        <a
          href={company.phoneHref}
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-amber-500 py-3 text-sm font-semibold text-ink"
        >
          <Phone className="h-4 w-4" />
          {t.common.callNow}
        </a>
        <a
          href={`mailto:${company.email}`}
          className="flex flex-1 items-center justify-center rounded-full border-[1.5px] border-ink py-3 text-sm font-semibold text-ink"
        >
          {t.common.email}
        </a>
      </div>
    </div>
  )
}
