import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { MapPin } from 'lucide-react'
import { Img } from '@/components/ui/Img'
import { Button } from '@/components/ui/Button'
import { RevealText } from '@/components/ui/Reveal'
import { useOverlayHeader } from '@/components/layout/HeaderTheme'
import { useContent } from '@/lib/i18n'
import { home } from '@/content/home'
import { EASE } from '@/lib/motion'

/**
 * Cinematic opener. The photograph settles from a slow zoom while the slogan rises word by word;
 * on scroll the image drifts and the copy lifts away, handing over to the introduction.
 * Desktop and mobile use separately art-directed crops.
 */
export function HomeHero() {
  useOverlayHeader()
  const c = useContent(home).hero
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const copyY = useTransform(scrollYProgress, [0, 0.6], ['0%', '-18%'])
  const copyOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0])

  return (
    <section ref={ref} aria-label={c.title.replace('\n', ' ')} className="on-dark relative isolate h-[calc(92svh-32px)] min-h-[560px] md:h-[calc(100svh-32px)] md:min-h-[640px] overflow-hidden bg-navy-950 text-white">
      <motion.div
        className="absolute inset-0 -z-10"
        style={reduce ? undefined : { y: imgY }}
        initial={reduce ? false : { scale: 1.14 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.6, ease: EASE }}
      >
        {/* Art-directed crops: portrait for phones, wide for everything else. */}
        <div className="absolute inset-0 md:hidden">
          <Img name="hero-home-mobile" alt={c.imageAlt} fill priority sizes="100vw" position="50% 60%" />
        </div>
        <div className="absolute inset-0 hidden md:block">
          <Img name="hero-home" alt={c.imageAlt} fill priority sizes="100vw" position="60% 50%" />
        </div>
      </motion.div>

      {/* Legibility layers — gentle, never a heavy wash over the photograph. */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950/85 via-navy-950/15 to-navy-950/35 md:from-navy-950/60 md:via-transparent md:to-navy-950/30" />
      <div aria-hidden className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-navy-950/75 via-navy-950/30 to-transparent to-70% md:block rtl:bg-gradient-to-l" />

      <motion.div style={reduce ? undefined : { y: copyY, opacity: copyOpacity }} className="container-site flex h-full flex-col justify-end pb-10 sm:pb-16 md:justify-center md:pt-20 md:pb-0">
        <motion.p
          className="eyebrow flex items-center gap-3 text-white/85"
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.5 }}
        >
          <motion.span
            aria-hidden
            className="h-px w-10 origin-left bg-gold rtl:origin-right"
            initial={reduce ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, ease: EASE, delay: 0.6 }}
          />
          {c.eyebrow}
        </motion.p>

        <RevealText as="h1" immediate delay={0.55} text={c.title} className="mt-5 max-w-4xl text-display text-white md:mt-7" />

        <motion.p
          className="mt-5 max-w-md text-lead text-white/85 md:mt-7 md:max-w-lg"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: EASE, delay: 1.15 }}
        >
          {c.lead}
        </motion.p>

        <motion.div
          className="mt-8 grid grid-cols-1 gap-3 sm:flex sm:gap-4 md:mt-10"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: EASE, delay: 1.35 }}
        >
          <Button to="/about" variant="gold" size="lg">
            {c.primary}
          </Button>
          <Button to="/collections" variant="outline-light" size="lg">
            {c.secondary}
          </Button>
        </motion.div>
      </motion.div>

      {/* Bottom rail: flagship location + scroll cue. */}
      <motion.div
        className="absolute inset-x-0 bottom-0 hidden md:block"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 1.7 }}
      >
        <div className="container-site flex items-center justify-between border-t border-white/15 py-5 text-xs text-white/70">
          <span className="flex items-center gap-2.5">
            <MapPin aria-hidden className="size-3.5 text-gold" strokeWidth={1.8} />
            <span className="text-white/50">{c.flagshipLabel}</span>
            <span className="text-white/85">{c.flagship}</span>
          </span>
          <span aria-hidden className="flex items-center gap-3 tracking-[0.2em] uppercase rtl:tracking-normal">
            {c.scroll}
            <span className="relative block h-8 w-px overflow-hidden bg-white/20">
              <motion.span
                className="absolute inset-x-0 top-0 h-1/2 bg-gold"
                animate={reduce ? undefined : { y: ['-100%', '200%'] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              />
            </span>
          </span>
        </div>
      </motion.div>
    </section>
  )
}
