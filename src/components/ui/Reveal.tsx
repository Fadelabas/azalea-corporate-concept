import { motion, useReducedMotion, useScroll, useTransform, type HTMLMotionProps } from 'motion/react'
import { useRef, useState, type ElementType, type ReactNode } from 'react'
import { EASE, inView } from '@/lib/motion'
import { cn } from '@/lib/cn'

/** Positioned wrapper classes that don't fight a caller-supplied absolute/fixed/sticky. */
const positioned = (className?: string) =>
  cn(/\b(absolute|fixed|sticky)\b/.test(className ?? '') ? '' : 'relative', 'overflow-hidden', className?.replace(/\babsolute!/, 'absolute'))

type RevealProps = HTMLMotionProps<'div'> & { delay?: number; y?: number; children: ReactNode }

/** Fade-and-rise once when scrolled into view. Respects reduced motion via <MotionConfig>. */
export function Reveal({ delay = 0, y = 28, children, ...rest }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={inView}
      transition={{ duration: 0.9, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

/**
 * Editorial headline reveal: each word rises from behind a mask.
 * Splits on spaces only, so Arabic letter joining inside words is preserved.
 */
export function RevealText({
  text,
  as: Tag = 'h2',
  className,
  delay = 0,
  immediate = false,
  id,
}: {
  id?: string
  text: string
  as?: ElementType
  className?: string
  delay?: number
  /** Animate on mount (heroes) instead of on scroll. */
  immediate?: boolean
}) {
  const reduce = useReducedMotion()
  const lines = text.split('\n')
  let wordIndex = 0
  const trigger = immediate ? { animate: 'show' } : { whileInView: 'show', viewport: inView }

  return (
    <Tag id={id} className={className}>
      <span className="sr-only">{text.replace(/\n/g, ' ')}</span>
      <motion.span aria-hidden initial={reduce ? 'show' : 'hidden'} {...trigger} className="block">
        {lines.map((line, li) => (
          <span key={li} className="block">
            {line.split(' ').map((word, wi) => {
              const i = wordIndex++
              return (
                <span key={wi} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
                  <motion.span
                    className="inline-block will-change-transform"
                    variants={{
                      hidden: { y: '110%' },
                      show: { y: '0%', transition: { duration: 1.1, ease: EASE, delay: delay + i * 0.055 } },
                    }}
                  >
                    {word}
                  </motion.span>
                  {wi < line.split(' ').length - 1 && ' '}
                </span>
              )
            })}
          </span>
        ))}
      </motion.span>
    </Tag>
  )
}

/** Image wrapper that drifts slowly against the scroll. Disabled for reduced motion. */
export function Parallax({ children, amount = 60, className }: { children: ReactNode; amount?: number; className?: string }) {
  const reduce = useReducedMotion()
  // Scroll-linked motion only on wide, fine-pointer screens: on phones it costs layout work for little effect.
  const [live] = useState(() => typeof window !== 'undefined' && window.matchMedia('(min-width: 768px) and (pointer: fine)').matches)
  if (reduce || !live) {
    return (
      <div className={positioned(className)}>
        <div className="absolute inset-0">{children}</div>
      </div>
    )
  }
  return <ParallaxLive amount={amount} className={className}>{children}</ParallaxLive>
}

function ParallaxLive({ children, amount, className }: { children: ReactNode; amount: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [-amount, amount])
  return (
    <div ref={ref} className={positioned(className)}>
      <motion.div style={{ top: -amount, bottom: -amount, y }} className="absolute inset-x-0">
        {children}
      </motion.div>
    </div>
  )
}

/** Image curtain reveal: a paper-coloured panel slides away when the image enters view. */
export function ImageReveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion()
  return (
    <div className={positioned(className)}>
      <motion.div
        initial={reduce ? false : { scale: 1.12 }}
        whileInView={{ scale: 1 }}
        viewport={inView}
        transition={{ duration: 1.6, ease: EASE, delay }}
        className="absolute inset-0"
      >
        {children}
      </motion.div>
      {!reduce && (
        <motion.div
          aria-hidden
          initial={{ scaleY: 1 }}
          whileInView={{ scaleY: 0 }}
          viewport={inView}
          transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1], delay }}
          className="pointer-events-none absolute inset-0 origin-top bg-paper"
        />
      )}
    </div>
  )
}
