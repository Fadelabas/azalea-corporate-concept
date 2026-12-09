import { motion } from 'motion/react'
import { Img } from '@/components/ui/Img'
import { Button } from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/Section'
import { ImageReveal, Parallax, Reveal, RevealText } from '@/components/ui/Reveal'
import { useContent } from '@/lib/i18n'
import { home } from '@/content/home'
import { EASE, inView } from '@/lib/motion'

/** Editorial introduction: oversized statement, offset image pair and three verified facts. */
export function HomeIntro() {
  const c = useContent(home).intro

  return (
    <section aria-labelledby="intro-title" className="section relative bg-paper">
      <div className="container-site">
        <div className="grid gap-8 md:gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Eyebrow>{c.eyebrow}</Eyebrow>
            <RevealText as="h2" id="intro-title" text={c.statement} className="mt-6 text-h2 text-navy md:mt-8" />
          </div>
          <div className="flex flex-col justify-end lg:col-span-4 lg:col-start-9">
            <Reveal>
              <p className="text-lead text-slate">{c.body}</p>
              <Button to="/about/our-story" variant="text" className="mt-8">
                {c.cta}
              </Button>
            </Reveal>
          </div>
        </div>

        {/* Offset image composition */}
        <div className="mt-12 grid grid-cols-12 items-end gap-4 md:mt-28 md:gap-6">
          <ImageReveal className="col-span-12 aspect-[4/3] md:col-span-8 md:aspect-[16/10]">
            <Parallax amount={40} className="h-full">
              <Img name="hero-about" alt={c.imageAlt} fill sizes="(min-width: 768px) 66vw, 100vw" />
            </Parallax>
          </ImageReveal>
          <div className="col-span-6 col-start-7 -mt-20 md:col-span-4 md:col-start-auto md:mt-0 md:mb-[-4rem]">
            <ImageReveal className="aspect-[4/5] shadow-[0_40px_80px_-40px_rgba(20,35,61,0.45)]" delay={0.15}>
              <Img name="home-decor" alt={c.detailAlt} fill sizes="(min-width: 768px) 33vw, 66vw" />
            </ImageReveal>
          </div>
        </div>

        {/* Verified facts */}
        <dl className="mt-14 grid grid-cols-3 border-t border-line md:mt-36">
          {c.facts.map((f, i) => (
            <motion.div
              key={f.value}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={inView}
              transition={{ duration: 0.9, ease: EASE, delay: i * 0.12 }}
              className="flex flex-col gap-2 py-6 pe-3 md:gap-4 md:py-12 md:pe-10 [&:not(:first-child)]:border-s [&:not(:first-child)]:ps-3 md:[&:not(:first-child)]:ps-10"
            >
              <dt className="order-2 max-w-xs text-xs leading-snug text-slate md:text-sm md:leading-relaxed">{f.label}</dt>
              <dd className="font-display order-1 text-[clamp(2rem,1.2rem+4vw,5.5rem)] leading-none text-blue">
                {f.value}
              </dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  )
}
