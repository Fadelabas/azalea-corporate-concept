import type { Transition, Variants } from 'motion/react'

/** House easing: long, decelerating — reads as "expensive" rather than bouncy. */
export const EASE = [0.16, 1, 0.3, 1] as const
export const EASE_IN_OUT = [0.76, 0, 0.24, 1] as const

export const tSlow: Transition = { duration: 1.1, ease: EASE }
export const tBase: Transition = { duration: 0.8, ease: EASE }
export const tFast: Transition = { duration: 0.45, ease: EASE }

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: tBase },
}

export const stagger = (gap = 0.08, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
})

/** Viewport options shared by scroll reveals: fire once, slightly before fully in view. */
export const inView = { once: true, margin: '0px 0px -12% 0px' } as const
