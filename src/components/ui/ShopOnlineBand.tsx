import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { useContent } from '@/lib/i18n'
import { ui } from '@/content/ui'
import { SHOP_URL } from '@/lib/paths'
import { Img } from './Img'
import { EASE, inView } from '@/lib/motion'
import { shopBand as copy } from '@/content/shop'

/** Full-width transition to azaleaonline.com — the whole panel is one large link target. */
export function ShopOnlineBand() {
  const c = useContent(copy)
  const t = useContent(ui)
  const reduce = useReducedMotion()
  const [l1, l2] = c.title.split('\n')

  return (
    <section aria-labelledby="shop-band-title" className="bg-paper px-[var(--spacing-gutter)] pb-[var(--spacing-gutter)]">
      <a
        href={SHOP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group on-dark relative isolate mx-auto block max-w-[110rem] overflow-hidden bg-navy text-white"
      >
        <div aria-hidden className="absolute inset-0 -z-10 opacity-35 transition-transform duration-[1.6s] ease-[var(--ease-out-expo)] group-hover:scale-105">
          <Img name="hero-collections" alt="" fill sizes="100vw" />
        </div>
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/90 to-navy/40 rtl:bg-gradient-to-l" />

        <div className="grid gap-8 px-[var(--spacing-gutter)] py-12 md:gap-12 md:py-28 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow flex items-center gap-3 text-gold">
              <span aria-hidden className="h-px w-8 bg-gold" />
              {c.eyebrow}
            </p>
            <h2 id="shop-band-title" className="mt-5 text-h1 text-white md:mt-6">
              <span className="block">{l1}</span>
              <span className="block text-white/60 italic rtl:not-italic">{l2}</span>
            </h2>
            <p className="mt-6 max-w-xl text-lead text-white/75">{c.body}</p>
          </div>

          <div className="flex flex-col gap-7 md:gap-10 lg:items-end">
            <ul className="flex flex-wrap gap-2 lg:justify-end" aria-label={c.eyebrow}>
              {c.categories.map((cat, i) => (
                <motion.li
                  key={cat}
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={inView}
                  transition={{ duration: 0.6, ease: EASE, delay: 0.04 * i }}
                  className="border border-white/20 px-3 py-1.5 text-xs text-white/80"
                >
                  {cat}
                </motion.li>
              ))}
            </ul>
            <span className="inline-flex items-center gap-5">
              <span className="text-sm font-semibold tracking-wide">{t.shopOnline}</span>
              <span className="relative grid size-16 place-items-center rounded-full bg-gold text-navy md:size-20 transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-110 md:size-24">
                <ArrowUpRight aria-hidden strokeWidth={1.4} className="size-8 transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:rotate-45 rtl:-scale-x-100" />
              </span>
            </span>
            <span className="text-xs text-white/50">
              {t.externalStore} <span className="sr-only">{t.opensInNewTab}</span>
            </span>
          </div>
        </div>
      </a>
    </section>
  )
}
