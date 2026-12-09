import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef, type ReactNode } from 'react'
import { Link } from 'react-router'
import { ChevronRight } from 'lucide-react'
import { Img } from './Img'
import { RevealText } from './Reveal'
import { StatusLabel } from './StatusLabel'
import { useOverlayHeader } from '@/components/layout/HeaderTheme'
import { useContent } from '@/lib/i18n'
import { ui } from '@/content/ui'
import { EASE } from '@/lib/motion'
import { cn } from '@/lib/cn'

type Crumb = { label: string; to?: string }

/**
 * Cinematic interior-page hero: full-bleed photograph, slow scale-in, word-reveal title,
 * breadcrumb, and an optional "illustrative" label. Puts the header in its transparent mode.
 */
export function PageHero({
  image,
  imageAlt,
  eyebrow,
  title,
  lead,
  crumbs = [],
  illustrative = false,
  position,
  height = 'tall',
  children,
}: {
  image: string
  imageAlt: string
  eyebrow?: string
  title: string
  lead?: string
  crumbs?: Crumb[]
  illustrative?: boolean
  position?: string
  height?: 'tall' | 'medium'
  children?: ReactNode
}) {
  useOverlayHeader()
  const t = useContent(ui)
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])

  return (
    <section
      ref={ref}
      className={cn(
        'on-dark relative isolate flex items-end overflow-hidden bg-navy-950 text-white',
        height === 'tall' ? 'min-h-[min(72svh,40rem)] md:min-h-[88svh]' : 'min-h-[min(60svh,34rem)] md:min-h-[70svh]',
      )}
    >
      <motion.div
        className="absolute inset-0 -z-10"
        style={reduce ? undefined : { y }}
        initial={reduce ? false : { scale: 1.1, opacity: 0.4 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2, ease: EASE }}
      >
        <Img name={image} alt={imageAlt} fill priority sizes="100vw" position={position} />
      </motion.div>
      {/* Legibility: soft vignette from the bottom and the reading edge. */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950/85 via-navy-950/30 to-navy-950/35" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/50 to-transparent rtl:bg-gradient-to-l" />

      <div className="container-site relative w-full pt-32 pb-12 md:pt-40 md:pb-20">
        {crumbs.length > 0 && (
          <motion.nav
            aria-label="Breadcrumb"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <ol className="mb-5 flex flex-wrap items-center gap-2 text-xs text-white/70 md:mb-8">
              <li>
                <Link to="/" className="link-underline hover:text-white">
                  {t.home}
                </Link>
              </li>
              {crumbs.map((c, i) => (
                <li key={i} className="flex items-center gap-2">
                  <ChevronRight aria-hidden className="flip-rtl size-3 opacity-60" />
                  {c.to ? (
                    <Link to={c.to} className="link-underline hover:text-white">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-white">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </motion.nav>
        )}
        {eyebrow && (
          <motion.p
            className="eyebrow mb-4 flex items-center gap-3 text-white/85 md:mb-6"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
          >
            <span aria-hidden className="h-px w-8 bg-gold" />
            {eyebrow}
          </motion.p>
        )}
        <RevealText as="h1" immediate delay={0.25} text={title} className="max-w-5xl text-h1 text-white" />
        {lead && (
          <motion.p
            className="mt-4 max-w-2xl text-lead text-white/80 md:mt-7"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.7 }}
          >
            {lead}
          </motion.p>
        )}
        {children && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.9 }} className="mt-10">
            {children}
          </motion.div>
        )}
        {illustrative && <StatusLabel status="illustrative" tone="dark" className="absolute end-[var(--spacing-gutter)] bottom-3 md:bottom-5" />}
      </div>
    </section>
  )
}
