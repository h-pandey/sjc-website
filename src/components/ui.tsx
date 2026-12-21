import { motion, useInView } from 'framer-motion'
import { useCountUp } from './useCountUp'
import clsx from 'clsx'
import { useRef, type ReactNode } from 'react'
import { Link } from 'react-router-dom'

export function Reveal({
  children,
  className,
  delay = 0,
  direction = 'up',
}: {
  children: ReactNode
  className?: string
  delay?: number
  direction?: 'up' | 'left' | 'right' | 'none'
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  const offsets = {
    up: { y: 28, x: 0 },
    left: { y: 0, x: -28 },
    right: { y: 0, x: 28 },
    none: { y: 0, x: 0 },
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, ...offsets[direction] }}
      animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function SectionLabel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.22em] text-amber-700',
        className,
      )}
    >
      <span className="h-[3px] w-7 rounded-full bg-amber-500" />
      {children}
    </span>
  )
}

/** Editorial section head: eyebrow + big headline, with the intro (and an optional action) beside it on wide screens. */
export function SectionHeading({
  title,
  subtitle,
  description,
  action,
  align = 'left',
}: {
  title: string
  subtitle?: string
  description?: ReactNode
  action?: ReactNode
  align?: 'left' | 'center'
}) {
  if (align === 'center') {
    return (
      <div className="mx-auto max-w-3xl text-center">
        {subtitle && <SectionLabel>{subtitle}</SectionLabel>}
        <h2 className="font-display mt-4 text-[clamp(1.9rem,3.3vw,2.9rem)] font-extrabold leading-[1.05] text-ink">
          {title}
        </h2>
        {description && <p className="mx-auto mt-5 max-w-2xl text-[17px] leading-relaxed text-ink-2">{description}</p>}
        {action && <div className="mt-6 flex justify-center">{action}</div>}
      </div>
    )
  }
  return (
    <div className="grid items-end gap-x-12 gap-y-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
      <div>
        {subtitle && <SectionLabel>{subtitle}</SectionLabel>}
        <h2 className="font-display mt-4 text-[clamp(1.9rem,3.3vw,2.9rem)] font-extrabold leading-[1.05] text-ink">
          {title}
        </h2>
      </div>
      {(description || action) && (
        <div className="flex flex-wrap items-end justify-between gap-4">
          {description && <p className="max-w-xl text-[17px] leading-relaxed text-ink-2">{description}</p>}
          {action}
        </div>
      )}
    </div>
  )
}

export function Button({
  children,
  href,
  variant = 'primary',
  onClick,
  type = 'button',
  className,
}: {
  children: ReactNode
  href?: string
  variant?: 'primary' | 'outline' | 'ink' | 'ghost'
  onClick?: () => void
  type?: 'button' | 'submit'
  className?: string
}) {
  const base =
    'group/btn inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 text-[15px] font-semibold transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-amber-700'

  const variants = {
    primary: 'border-[1.5px] border-amber-500 bg-amber-500 text-ink shadow-[0_10px_24px_-14px_rgb(217_119_6/0.9)] hover:border-amber-400 hover:bg-amber-400',
    outline: 'border-[1.5px] border-ink text-ink hover:bg-ink hover:text-sand',
    ink: 'border-[1.5px] border-ink bg-ink text-white hover:bg-navy',
    ghost: 'text-ink-2 hover:text-ink',
  }

  const classes = clsx(base, variants[variant], className)

  if (href) {
    const isExternal = href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:')
    if (isExternal) {
      return (
        <a href={href} className={classes}>
          {children}
        </a>
      )
    }
    return (
      <Link to={href} className={classes}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  )
}

export function StatCounter({
  value,
  suffix = '',
  label,
  align = 'center',
}: {
  value: number
  suffix?: string
  label: string
  align?: 'center' | 'left'
}) {
  const { ref, count } = useCountUp(value)
  return (
    <div ref={ref} className={align === 'center' ? 'text-center' : ''}>
      <div className="font-display whitespace-nowrap text-4xl font-extrabold text-ink tabular-nums sm:text-5xl">
        {count.toLocaleString('en-IN')}
        <span className="text-[0.55em] text-amber-700">{suffix}</span>
      </div>
      <p className="mt-2 text-sm text-ink-2">{label}</p>
    </div>
  )
}

export function Card({
  children,
  className,
  hover = true,
}: {
  children: ReactNode
  className?: string
  hover?: boolean
}) {
  return (
    <div
      className={clsx(
        'rounded-2xl border border-edge bg-white p-6 shadow-lift',
        hover && 'transition-all duration-300 hover:-translate-y-0.5 hover:border-amber-500/70',
        className,
      )}
    >
      {children}
    </div>
  )
}

/** Page header: open sky over a setting-out grid, with an optional framed site photo. */
export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageCaption,
  children,
}: {
  eyebrow: string
  title: string
  description?: string
  image?: string
  imageCaption?: string
  children?: ReactNode
}) {
  return (
    <section className="sky-gradient relative overflow-hidden pb-14 pt-32 lg:pb-20 lg:pt-40">
      <div className="grid-overlay absolute inset-0" />
      <div
        className={clsx(
          'relative mx-auto grid max-w-7xl items-center gap-10 px-6 lg:px-8',
          image && 'lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]',
        )}
      >
        <Reveal>
          <SectionLabel>{eyebrow}</SectionLabel>
          <h1
            className={clsx(
              'font-display mt-5 max-w-4xl font-extrabold leading-[1.04] text-ink',
              image ? 'text-[clamp(2.2rem,3.7vw,3.4rem)]' : 'text-[clamp(2.3rem,4.4vw,3.9rem)]',
            )}
          >
            {title}
          </h1>
          {description && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-2">{description}</p>}
          {children}
        </Reveal>
        {image && (
          <Reveal delay={0.15} direction="left" className="hidden lg:block">
            <figure className="relative m-0 rotate-[1.5deg] overflow-hidden rounded-2xl border-8 border-white shadow-float">
              <img src={image} alt="" className="aspect-[4/3] w-full object-cover" />
              {imageCaption && (
                <figcaption className="absolute bottom-3 left-3 rounded-md bg-white px-2.5 py-1 text-[13px] font-semibold text-ink">
                  {imageCaption}
                </figcaption>
              )}
            </figure>
          </Reveal>
        )}
      </div>
    </section>
  )
}
