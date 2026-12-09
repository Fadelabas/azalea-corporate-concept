import { Suspense, useEffect, useLayoutEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { motion } from 'motion/react'
import { Header, NOTICE_H } from './Header'
import { Footer } from './Footer'
import { HeaderThemeProvider } from './HeaderTheme'
import { useContent, useI18n } from '@/lib/i18n'
import { ui } from '@/content/ui'
import { EASE } from '@/lib/motion'

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useLayoutEffect(() => {
    if (hash) return
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])
  useEffect(() => {
    if (!hash) return
    const t = window.setTimeout(() => document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView(), 120)
    return () => window.clearTimeout(t)
  }, [pathname, hash])
  return null
}

/** Slim, always-visible transparency notice (scrolls away; the footer repeats it). */
function ConceptNotice() {
  const t = useContent(ui)
  return (
    <div
      role="note"
      style={{ height: NOTICE_H }}
      className="relative z-[51] flex items-center justify-center bg-navy-950 px-4 text-center text-[10.5px] leading-tight whitespace-nowrap text-white/80 sm:text-xs"
    >
      <span aria-hidden className="me-2 inline-block size-1.5 shrink-0 rounded-full bg-gold" />
      <span className="hidden sm:inline">{t.conceptNotice}</span>
      <span className="sm:hidden">{t.conceptNoticeShort}</span>
    </div>
  )
}

function PageFallback() {
  return <div className="min-h-[100svh] bg-paper" aria-busy="true" />
}

export function Layout() {
  const t = useContent(ui)
  const { pathname } = useLocation()
  const { lang } = useI18n()

  return (
    <HeaderThemeProvider>
      <a
        href="#main"
        className="sr-only z-[100] bg-gold px-4 py-3 font-semibold text-navy focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
      >
        {t.skipToContent}
      </a>
      <ScrollManager />
      <ConceptNotice />
      <Header />
      <div id="app-content">
        <Suspense fallback={<PageFallback />}>
          <motion.main
            id="main"
            key={`${pathname}-${lang}`}
            tabIndex={-1}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="outline-none"
          >
            <Outlet />
          </motion.main>
        </Suspense>
        <Footer />
      </div>
    </HeaderThemeProvider>
  )
}
