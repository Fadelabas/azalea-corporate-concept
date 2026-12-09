import { useState } from 'react'
import { Link } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { Img } from '@/components/ui/Img'
import { Button } from '@/components/ui/Button'
import { SectionIntro } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { useContent } from '@/lib/i18n'
import { home } from '@/content/home'
import { collections } from '@/content/collections'
import { EASE, inView } from '@/lib/motion'
import { cn } from '@/lib/cn'

/**
 * Desktop: an editorial index — hovering or focusing a collection swaps the large photograph.
 * Mobile/tablet: a horizontal snap gallery with full-bleed portrait cards.
 */
export function CollectionsShowcase() {
  const c = useContent(home).collections
  const list = useContent(collections)
  const [active, setActive] = useState(0)
  const current = list[active]

  return (
    <section aria-labelledby="collections-title" className="section relative overflow-hidden bg-mist">
      <div className="container-site">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-10">
          <SectionIntro id="collections-title" eyebrow={c.eyebrow} title={c.title} lead={c.lead} />
          <Reveal className="shrink-0">
            <Button to="/collections" variant="outline">
              {c.cta}
            </Button>
          </Reveal>
        </div>

        {/* Desktop index + stage */}
        <div className="mt-20 hidden gap-16 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          <ol className="flex flex-col justify-center">
            {list.map((item, i) => (
              <motion.li
                key={item.slug}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={inView}
                transition={{ duration: 0.8, ease: EASE, delay: i * 0.05 }}
              >
                <Link
                  to={`/collections/${item.slug}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group flex items-baseline gap-6 border-b border-navy/10 py-4"
                >
                  <span className={cn('w-8 text-xs font-semibold tabular-nums transition-colors', i === active ? 'text-gold-deep' : 'text-muted')}>{item.index}</span>
                  <span
                    className={cn(
                      'font-display text-[clamp(1.75rem,1.2rem+1.3vw,2.75rem)] leading-tight transition-[color,transform] duration-500 ease-[var(--ease-out-expo)]',
                      i === active ? 'translate-x-2 text-navy rtl:-translate-x-2' : 'text-navy/35 group-hover:text-navy/70',
                    )}
                  >
                    {item.title}
                  </span>
                  <ArrowRight
                    aria-hidden
                    strokeWidth={1.4}
                    className={cn('flip-rtl ms-auto size-5 self-center transition-all duration-500', i === active ? 'text-navy opacity-100' : 'opacity-0')}
                  />
                </Link>
              </motion.li>
            ))}
          </ol>

          <div className="relative aspect-[4/5] max-h-[78vh] w-full overflow-hidden bg-sand">
            <AnimatePresence initial={false} mode="sync">
              <motion.div
                key={current.slug}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.06, clipPath: 'inset(0 0 0 100%)' }}
                animate={{ opacity: 1, scale: 1, clipPath: 'inset(0 0 0 0%)' }}
                exit={{ opacity: 0.6, scale: 1.02 }}
                transition={{ duration: 0.9, ease: EASE }}
              >
                <Img name={current.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" />
              </motion.div>
            </AnimatePresence>
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-8 text-white">
              <AnimatePresence mode="wait">
                <motion.div key={current.slug} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.5, ease: EASE }}>
                  <p className="eyebrow text-gold">{current.kicker}</p>
                  <p className="mt-3 max-w-sm text-lg text-white/90">{current.summary}</p>
                </motion.div>
              </AnimatePresence>
              <span aria-hidden className="font-display text-7xl leading-none text-white/25 tabular-nums">{current.index}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile / tablet gallery */}
      <div className="mt-10 lg:hidden">
        <ul className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--spacing-gutter)] pb-2 scroll-px-[var(--spacing-gutter)]">
          {list.map((item) => (
            <li key={item.slug} className="w-[78vw] max-w-[22rem] shrink-0 snap-start sm:w-[44vw]">
              <Link to={`/collections/${item.slug}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Img name={item.image} alt="" fill sizes="(min-width: 640px) 44vw, 78vw" imgClassName="transition-transform duration-700 group-hover:scale-105" />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-950/60 to-transparent" />
                  <span aria-hidden className="font-display absolute end-4 top-3 text-4xl text-white/50">{item.index}</span>
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <p className="font-display text-3xl">{item.title}</p>
                    <p className="mt-1 text-sm text-white/80">{item.summary}</p>
                  </div>
                </div>
              </Link>
            </li>
          ))}
          <li aria-hidden className="w-px shrink-0" />
        </ul>
      </div>
    </section>
  )
}
