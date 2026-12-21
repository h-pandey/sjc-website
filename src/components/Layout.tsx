import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, Mail, MapPin, Phone, ArrowUpRight, ShieldCheck } from 'lucide-react'
import clsx from 'clsx'
import { company } from '../data/company'
import { pages } from '../data/seo'
import { useI18n } from '../i18n/context'
import { ScrollProgress } from './ScrollProgress'
import { BackToTop } from './BackToTop'
import { MobileCallBar } from './MobileCallBar'
import { PageTransition } from './PageTransition'
import { LanguageSwitcher } from './LanguageSwitcher'

export function Layout() {
  const { t } = useI18n()

  const nav = pages.map((page) => ({ to: page.path, label: t.nav[page.key] }))
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const solid = scrolled || menuOpen

  return (
    <div className="relative min-h-screen pb-20 lg:pb-0">
      <ScrollProgress />

      <header
        className={clsx(
          'fixed inset-x-0 top-0 z-40 transition-all duration-500',
          solid
            ? 'border-b border-edge/80 bg-white/80 py-3 shadow-[0_10px_30px_-24px_rgb(19_33_58/0.6)] backdrop-blur-xl'
            : 'bg-transparent py-5',
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 lg:px-8">
          <Link to="/" className="group flex items-center gap-3">
            <img
              src="/logo.jpeg"
              alt="Shree Jagannath Construction"
              className="h-11 w-11 rounded-xl object-cover shadow-sm ring-1 ring-ink/10 transition-transform group-hover:scale-105"
            />
            <div className="leading-tight">
              <div className="font-display whitespace-nowrap text-[15px] font-bold text-ink">Shree Jagannath</div>
              <div className="whitespace-nowrap text-xs font-medium text-ink-2">Construction · since 1992</div>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 xl:flex">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  clsx(
                    'relative px-3 py-2 text-[14px] font-medium transition-colors',
                    isActive ? 'text-ink' : 'text-ink-2 hover:text-ink',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-x-3 -bottom-0.5 h-[3px] rounded-full bg-amber-500"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Between lg and xl the menu button shows too: keep these buttons beside it on the right. */}
          <div className="hidden items-center gap-2 lg:ml-auto lg:mr-3 lg:flex xl:mx-0">
            <LanguageSwitcher compact />
            {/* Links to the contact page: a mailto: link does nothing on computers without a mail app. */}
            <Link
              to="/contact"
              className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-full bg-amber-500 px-5 text-sm font-semibold text-ink shadow-[0_10px_24px_-14px_rgb(217_119_6/0.9)] transition hover:-translate-y-0.5 hover:bg-amber-400"
            >
              {t.common.getInTouch}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <button
            type="button"
            className="rounded-xl p-2 text-ink hover:bg-ink/5 xl:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={t.common.toggleMenu}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden border-t border-edge bg-white xl:hidden"
            >
              <nav className="flex max-h-[calc(100svh-80px)] flex-col gap-1 overflow-y-auto px-6 py-4">
                {nav.map((item, i) => (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                  >
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) =>
                        clsx(
                          'flex items-center justify-between rounded-xl px-4 py-3 text-[15px] font-medium',
                          isActive ? 'bg-sand text-ink' : 'text-ink-2 hover:bg-sand/60',
                        )
                      }
                    >
                      {({ isActive }) => (
                        <>
                          {item.label}
                          {isActive && <span className="h-2 w-2 rounded-full bg-amber-500" />}
                        </>
                      )}
                    </NavLink>
                  </motion.div>
                ))}
                <a
                  href={company.phoneHref}
                  className="mt-2 rounded-xl border-[1.5px] border-ink px-4 py-3 text-center text-sm font-semibold text-ink"
                >
                  {company.phone}
                </a>
                <div className="mt-3 lg:hidden">
                  <LanguageSwitcher />
                </div>
                <a
                  href={`mailto:${company.email}`}
                  className="mt-2 rounded-xl bg-amber-500 px-4 py-3 text-center text-sm font-semibold text-ink lg:hidden"
                >
                  {t.common.emailUs}
                </a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        <AnimatePresence mode="wait">
          <PageTransition key={location.pathname}>
            <Outlet />
          </PageTransition>
        </AnimatePresence>
      </main>

      <footer className="bg-navy text-white/70">
        <div className="hazard-rail rounded-none" />
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-4">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3">
                <img src="/logo.jpeg" alt="" className="h-12 w-12 rounded-xl object-cover" />
                <div>
                  <div className="font-display text-xl font-bold text-white">{company.legalName}</div>
                  <p className="text-sm text-amber-400">{company.tagline}</p>
                </div>
              </div>
              <p className="mt-5 max-w-md text-sm leading-relaxed">{company.description}</p>
              <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1.5 text-xs font-medium text-emerald-300">
                <ShieldCheck className="h-3.5 w-3.5" />
                {t.iso.badge} · {t.iso.system}
              </p>
              <p className="mt-3 text-xs text-white/45">GSTIN: {company.gstin}</p>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white/45">{t.common.navigate}</h3>
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 lg:grid-cols-1">
                {nav.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="text-sm transition hover:text-amber-400">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white/45">{t.common.contact}</h3>
              <ul className="mt-4 space-y-3">
                <li>
                  <a href={company.phoneHref} className="flex items-center gap-2 text-sm transition hover:text-amber-400">
                    <Phone className="h-4 w-4 shrink-0 text-amber-400" />
                    {company.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${company.email}`}
                    className="flex items-center gap-2 text-sm transition hover:text-amber-400"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-amber-400" />
                    {company.email}
                  </a>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  {company.location}
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col justify-between gap-2 border-t border-white/10 pt-8 text-xs text-white/45 sm:flex-row">
            <p>
              © {new Date().getFullYear()} {company.legalName}. {t.common.allRights}
            </p>
            <p>{t.iso.name} · Jajpur Road, Odisha</p>
          </div>
        </div>
      </footer>

      <BackToTop />
      <MobileCallBar />
    </div>
  )
}
