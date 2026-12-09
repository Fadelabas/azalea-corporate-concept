import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react'
import { ChevronDown, Menu, ArrowUpRight, Globe } from 'lucide-react'
import { Logo } from '@/components/ui/Logo'
import { Img } from '@/components/ui/Img'
import { MobileMenu } from './MobileMenu'
import { useHeaderTheme } from './HeaderTheme'
import { useContent, useI18n } from '@/lib/i18n'
import { nav } from '@/content/site'
import { collections } from '@/content/collections'
import { ui } from '@/content/ui'
import { SHOP_URL } from '@/lib/paths'
import { EASE } from '@/lib/motion'
import { cn } from '@/lib/cn'

export const NOTICE_H = 32

type PanelId = 'about' | 'collections' | null

export function Header() {
  const t = useContent(ui)
  const items = useContent(nav)
  const cols = useContent(collections)
  const { toggleLang } = useI18n()
  const { overlay } = useHeaderTheme()
  const { pathname } = useLocation()

  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [panel, setPanel] = useState<PanelId>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const closeTimer = useRef<number | undefined>(undefined)

  const { scrollY } = useScroll()
  // Slides up over the concept notice as the page scrolls; a transform, so it costs no layout.
  const offset = useTransform(scrollY, [0, NOTICE_H], [NOTICE_H, 0], { clamp: true })

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 24)
    // Smart sticky: tuck away while reading downwards, return on any upward scroll.
    if (panel || mobileOpen) return setHidden(false)
    setHidden(y > 480 && y > prev + 2)
  })

  // Close menus on navigation.
  useEffect(() => {
    setPanel(null)
    setMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!panel) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setPanel(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [panel])

  const solid = scrolled || !overlay || panel !== null
  const light = !solid // light text over photography

  const open = (id: PanelId) => {
    window.clearTimeout(closeTimer.current)
    setPanel(id)
  }
  const scheduleClose = () => {
    window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => setPanel(null), 160)
  }

  const aboutItem = items[0]
  const collectionsLabel = items[1].label

  const linkCls = (active: boolean) =>
    cn(
      'relative py-2 text-[0.8125rem] font-semibold tracking-wide transition-colors duration-300 rtl:text-[0.9375rem] rtl:tracking-normal',
      light ? 'text-white/90 hover:text-white' : 'text-navy/80 hover:text-navy',
      active && (light ? 'text-white' : 'text-navy'),
    )

  const activeBar = (
    <motion.span layoutId="nav-active" className="absolute inset-x-0 -bottom-0.5 h-px bg-gold" transition={{ duration: 0.5, ease: EASE }} />
  )

  return (
    <>
      <motion.div style={{ y: offset }} className="fixed inset-x-0 top-0 z-50">
      <motion.header
        animate={{ y: hidden ? '-110%' : '0%' }}
        transition={{ duration: 0.45, ease: EASE }}
        className={cn(
          'relative transition-[background-color,box-shadow,backdrop-filter] duration-500',
          solid ? 'bg-paper/92 shadow-[0_1px_0_var(--color-line)] backdrop-blur-xl' : 'bg-transparent',
        )}
        onMouseLeave={scheduleClose}
      >
        <div className={cn('container-site flex items-center justify-between gap-6 transition-[height] duration-500', scrolled ? 'h-14 md:h-16' : 'h-16 md:h-20')}>
          <Link to="/" aria-label="AZALEA — Home" className="shrink-0">
            <Logo tone={light ? 'light' : 'dark'} />
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="Primary" className="hidden xl:block">
            <ul className="flex items-center gap-8">
              <li onMouseEnter={() => open('about')}>
                <button
                  type="button"
                  aria-expanded={panel === 'about'}
                  aria-controls="panel-about"
                  onClick={() => setPanel(panel === 'about' ? null : 'about')}
                  className={cn(linkCls(pathname.startsWith('/about') || pathname === '/news'), 'inline-flex items-center gap-1.5')}
                >
                  {aboutItem.label}
                  <ChevronDown aria-hidden className={cn('size-3.5 transition-transform duration-300', panel === 'about' && 'rotate-180')} />
                  {(pathname.startsWith('/about') || pathname === '/news') && activeBar}
                </button>
              </li>
              <li onMouseEnter={() => open('collections')}>
                <button
                  type="button"
                  aria-expanded={panel === 'collections'}
                  aria-controls="panel-collections"
                  onClick={() => setPanel(panel === 'collections' ? null : 'collections')}
                  className={cn(linkCls(pathname.startsWith('/collections') || pathname === '/brands'), 'inline-flex items-center gap-1.5')}
                >
                  {collectionsLabel}
                  <ChevronDown aria-hidden className={cn('size-3.5 transition-transform duration-300', panel === 'collections' && 'rotate-180')} />
                  {(pathname.startsWith('/collections') || pathname === '/brands') && activeBar}
                </button>
              </li>
              {items.slice(2).map((item) => (
                <li key={item.to} onMouseEnter={() => open(null)}>
                  <NavLink to={item.to!} className={({ isActive }) => linkCls(isActive)}>
                    {({ isActive }) => (
                      <>
                        {item.label}
                        {isActive && activeBar}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2 sm:gap-4">
            <button
              type="button"
              onClick={toggleLang}
              aria-label={t.languageSwitchLabel}
              className={cn(
                'hidden h-10 items-center gap-2 px-2 text-[0.8125rem] font-semibold transition-colors sm:inline-flex',
                light ? 'text-white/90 hover:text-white' : 'text-navy/80 hover:text-navy',
              )}
            >
              <Globe aria-hidden className="size-4" strokeWidth={1.6} />
              <span lang={t.languageSwitch === 'English' ? 'en' : 'ar'}>{t.languageSwitch}</span>
            </button>
            <NavLink
              to="/contact"
              className={({ isActive }) => cn(linkCls(isActive), 'hidden xl:inline-block')}
            >
              {t.contact}
            </NavLink>
            <a
              href={SHOP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                'group hidden h-11 items-center gap-2 px-5 text-[0.8125rem] font-semibold tracking-wide transition-colors duration-300 sm:inline-flex rtl:tracking-normal',
                light ? 'bg-white text-navy hover:bg-gold' : 'bg-navy text-white hover:bg-blue-deep',
              )}
            >
              {t.shopOnline}
              <ArrowUpRight aria-hidden className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100" strokeWidth={1.8} />
              <span className="sr-only">{t.opensInNewTab}</span>
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={t.openMenu}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              className={cn('grid size-11 place-items-center xl:hidden', light ? 'text-white' : 'text-navy')}
            >
              <Menu aria-hidden strokeWidth={1.5} className="size-6" />
            </button>
          </div>
        </div>

        {/* Desktop mega panels */}
        <AnimatePresence>
          {panel && (
            <motion.div
              key="panel"
              initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
              animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
              exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
              transition={{ duration: 0.55, ease: EASE }}
              onMouseEnter={() => open(panel)}
              className="absolute inset-x-0 top-full hidden border-t border-line bg-paper shadow-[0_30px_60px_-30px_rgba(20,35,61,0.25)] xl:block"
            >
              {panel === 'about' && (
                <div id="panel-about" className="container-site grid grid-cols-[1fr_1fr_1.1fr] gap-12 py-12">
                  <div>
                    <p className="eyebrow text-blue-deep">{aboutItem.label}</p>
                    <p className="font-display mt-5 text-4xl leading-tight text-navy">{t.languageSwitch === 'English' ? 'البيت لبِحبَّك' : 'The Home that Loves you Back'}</p>
                  </div>
                  <ul className="flex flex-col">
                    {aboutItem.children!.map((c) => (
                      <li key={c.to}>
                        <Link to={c.to} className="group flex flex-col border-b border-line py-4">
                          <span className="font-display text-2xl text-navy transition-colors group-hover:text-blue-deep">{c.label}</span>
                          <span className="mt-1 text-sm text-slate">{c.description}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link to="/about" className="group relative block aspect-[4/3] overflow-hidden" tabIndex={-1} aria-hidden>
                    <Img name="hero-about" alt="" fill sizes="30vw" imgClassName="transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-105" />
                  </Link>
                </div>
              )}
              {panel === 'collections' && (
                <div id="panel-collections" className="container-site py-10">
                  <ul className="grid grid-cols-4 gap-x-6 gap-y-8">
                    {cols.map((c) => (
                      <li key={c.slug}>
                        <Link to={`/collections/${c.slug}`} className="group flex items-center gap-4">
                          <span className="relative block size-20 shrink-0 overflow-hidden">
                            <Img name={c.image} alt="" fill sizes="80px" imgClassName="transition-transform duration-700 group-hover:scale-110" />
                          </span>
                          <span className="flex flex-col">
                            <span className="font-display text-xl text-navy transition-colors group-hover:text-blue-deep">{c.title}</span>
                            <span className="mt-0.5 text-xs text-slate">{c.summary}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-10 flex items-center gap-8 border-t border-line pt-6 text-sm font-semibold text-navy">
                    <Link to="/collections" className="link-underline">
                      {t.allCollections}
                    </Link>
                    <Link to="/brands" className="link-underline">
                      {t.brands}
                    </Link>
                    <a href={SHOP_URL} target="_blank" rel="noopener noreferrer" className="link-underline ms-auto inline-flex items-center gap-1.5 text-blue-deep">
                      {t.shopOnline} <ArrowUpRight aria-hidden className="size-4 rtl:-scale-x-100" />
                      <span className="sr-only">{t.opensInNewTab}</span>
                    </a>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
      </motion.div>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  )
}
