import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { X, Plus, ArrowUpRight, Phone, Globe } from 'lucide-react'
import { Logo } from '@/components/ui/Logo'
import { SocialIcon } from '@/components/ui/SocialIcon'
import { useContent, useI18n } from '@/lib/i18n'
import { nav, company } from '@/content/site'
import { collections } from '@/content/collections'
import { ui } from '@/content/ui'
import { SHOP_URL } from '@/lib/paths'
import { EASE } from '@/lib/motion'
import { cn } from '@/lib/cn'

const MENU_STATE = 'azaleaMenu'

/**
 * Mobile / tablet navigation dialog.
 * - Compact type so the whole primary list fits a phone screen; actions live in a sticky
 *   bottom bar within thumb reach.
 * - Focus is moved in and trapped; Escape closes; background is inert and scroll-locked.
 * - Opening pushes a history entry, so the phone's Back gesture closes the menu instead of
 *   leaving the page. Links inside navigate with `replace`, consuming that entry.
 */
export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const t = useContent(ui)
  const items = useContent(nav)
  const cols = useContent(collections)
  const { toggleLang } = useI18n()
  const [expanded, setExpanded] = useState<string | null>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  /** Close via UI: pop our history entry if it is on top (popstate then calls onClose). */
  const requestClose = useCallback(() => {
    if ((window.history.state as Record<string, unknown> | null)?.[MENU_STATE]) window.history.back()
    else onClose()
  }, [onClose])

  useEffect(() => {
    if (!open) {
      setExpanded(null)
      return
    }
    window.history.pushState({ ...(window.history.state ?? {}), [MENU_STATE]: true }, '')
    const onPop = () => onClose()
    window.addEventListener('popstate', onPop)

    const prevFocus = document.activeElement as HTMLElement | null
    const main = document.getElementById('app-content')
    main?.setAttribute('inert', '')
    const scrollY = window.scrollY
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') return requestClose()
      if (e.key !== 'Tab' || !panelRef.current) return
      const f = panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
      const first = f[0]
      const last = f[f.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('popstate', onPop)
      main?.removeAttribute('inert')
      document.body.style.overflow = ''
      if (Math.abs(window.scrollY - scrollY) > 2) window.scrollTo({ top: scrollY })
      prevFocus?.focus?.({ preventScroll: true })
    }
  }, [open, onClose, requestClose])

  const groups = [
    { key: 'about', label: items[0].label, links: items[0].children!.map((c) => ({ label: c.label, to: c.to })) },
    {
      key: 'collections',
      label: items[1].label,
      links: [...cols.map((c) => ({ label: c.title, to: `/collections/${c.slug}` })), { label: t.allCollections, to: '/collections' }, { label: t.brands, to: '/brands' }],
    },
  ]
  const flat = [...items.slice(2).map((i) => ({ label: i.label, to: i.to! })), { label: t.contact, to: '/contact' }]

  let row = 0
  const item = {
    hidden: { opacity: 0, y: 14 },
    show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE, delay: 0.12 + i * 0.035 } }),
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label={t.menu}
          initial={{ clipPath: 'inset(0 0 100% 0)' }}
          animate={{ clipPath: 'inset(0 0 0% 0)' }}
          exit={{ clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.4, ease: [0.76, 0, 0.24, 1] } }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          className="on-dark fixed inset-0 z-[60] flex h-[100dvh] flex-col bg-navy text-white xl:hidden"
        >
          <div className="container-site flex h-16 shrink-0 items-center justify-between border-b border-white/10">
            <Link to="/" replace onClick={onClose} aria-label="AZALEA — Home">
              <Logo tone="light" />
            </Link>
            <button ref={closeRef} type="button" onClick={requestClose} aria-label={t.closeMenu} className="-me-2 grid size-12 place-items-center">
              <X aria-hidden strokeWidth={1.5} className="size-6" />
            </button>
          </div>

          <nav aria-label="Primary" className="container-site flex-1 overflow-y-auto overscroll-contain pt-2 pb-8">
            <ul>
              {groups.map((g) => {
                const isOpen = expanded === g.key
                return (
                  <motion.li key={g.key} variants={item} initial="hidden" animate="show" custom={row++} className="border-b border-white/10">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setExpanded(isOpen ? null : g.key)}
                      className="font-display flex min-h-14 w-full items-center justify-between py-3 text-start text-[1.75rem] leading-tight sm:text-[2.25rem]"
                    >
                      {g.label}
                      <Plus aria-hidden strokeWidth={1.3} className={cn('size-5 text-gold transition-transform duration-300', isOpen && 'rotate-45')} />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.ul
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: EASE }}
                          className={cn('overflow-hidden', g.key === 'collections' && 'grid grid-cols-2 gap-x-4')}
                        >
                          {g.links.map((l) => (
                            <li key={l.to}>
                              <Link to={l.to} replace onClick={onClose} className="flex min-h-11 items-center text-[0.9375rem] text-white/75 hover:text-white">
                                {l.label}
                              </Link>
                            </li>
                          ))}
                          <li className={cn('h-3', g.key === 'collections' && 'col-span-2')} aria-hidden />
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </motion.li>
                )
              })}
              {flat.map((l) => (
                <motion.li key={l.to} variants={item} initial="hidden" animate="show" custom={row++} className="border-b border-white/10">
                  <Link to={l.to} replace onClick={onClose} className="font-display flex min-h-14 items-center py-3 text-[1.75rem] leading-tight sm:text-[2.25rem]">
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>

            <motion.div variants={item} initial="hidden" animate="show" custom={row++} className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <a href={company.phone.href} className="inline-flex min-h-11 items-center gap-3 text-sm text-white/80">
                <Phone aria-hidden className="size-4 text-gold" strokeWidth={1.6} />
                <span dir="ltr">{company.phone.intl}</span>
              </a>
              <ul className="flex gap-1">
                {company.social.map((s) => (
                  <li key={s.id}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} ${t.opensInNewTab}`} className="grid size-11 place-items-center text-white/70 hover:text-gold">
                      <SocialIcon id={s.id} className="size-[18px]" />
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </nav>

          {/* Thumb-zone action bar */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.2 }}
            className="shrink-0 border-t border-white/10 bg-navy-950 px-[var(--spacing-gutter)] pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
          >
            <div className="grid grid-cols-[1fr_auto] gap-3">
              <a href={SHOP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center justify-center gap-2 bg-gold px-5 text-sm font-semibold text-navy">
                {t.shopOnline} <ArrowUpRight aria-hidden className="size-4 rtl:-scale-x-100" />
                <span className="sr-only">{t.opensInNewTab}</span>
              </a>
              <button type="button" onClick={toggleLang} aria-label={t.languageSwitchLabel} className="inline-flex h-12 items-center justify-center gap-2 border border-white/25 px-5 text-sm font-semibold">
                <Globe aria-hidden className="size-4" strokeWidth={1.6} />
                <span lang={t.languageSwitch === 'English' ? 'en' : 'ar'}>{t.languageSwitch}</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
