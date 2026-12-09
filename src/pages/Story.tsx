import { motion } from 'motion/react'
import { PageHero } from '@/components/ui/PageHero'
import { Img } from '@/components/ui/Img'
import { Button } from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/Section'
import { ImageReveal, Parallax, Reveal, RevealText } from '@/components/ui/Reveal'
import { StatusLabel } from '@/components/ui/StatusLabel'
import { useContent } from '@/lib/i18n'
import { usePageMeta } from '@/lib/seo'
import { aboutContent } from '@/content/about'
import { EASE, inView } from '@/lib/motion'

export default function Story() {
  const c = useContent(aboutContent).story
  usePageMeta(c.meta)

  return (
    <>
      <PageHero
        image="hero-story"
        imageAlt={c.hero.imageAlt}
        eyebrow={c.hero.eyebrow}
        title={c.hero.title}
        lead={c.hero.lead}
        crumbs={[{ label: c.crumbs.about, to: '/about' }, { label: c.crumbs.current }]}
        illustrative
      />

      {/* Opening statement, centred and quiet */}
      <section aria-labelledby="story-lead" className="section bg-paper">
        <div className="container-site">
          <div className="mx-auto max-w-4xl text-center">
            <span aria-hidden className="mx-auto mb-8 block h-px md:mb-10 w-16 bg-gold" />
            <RevealText as="h2" id="story-lead" text={c.lead.statement} className="text-h2 text-navy" />
          </div>
        </div>
      </section>

      {/* Typographic timeline */}
      <section aria-labelledby="story-timeline" className="section bg-mist pt-0 md:pt-0">
        <div className="container-site">
          <div className="grid gap-8 border-t border-navy/15 pt-12 md:gap-12 md:pt-16 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-32">
                <Eyebrow>{c.timeline.eyebrow}</Eyebrow>
                <RevealText as="h2" id="story-timeline" text={c.timeline.title} className="mt-6 text-h2 text-navy" />
              </div>
            </div>
            <ol className="lg:col-span-8">
              {c.timeline.items.map((it) => (
                <motion.li
                  key={it.marker}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={inView}
                  transition={{ duration: 0.9, ease: EASE }}
                  className="grid gap-3 border-b border-navy/15 py-8 first:pt-0 sm:grid-cols-[11rem_1fr] sm:gap-8 md:py-14 md:first:pt-0"
                >
                  <span className="font-display text-[clamp(2.25rem,1.8rem+3vw,4.5rem)] leading-none text-blue">
                    {it.marker}
                  </span>
                  <div>
                    <h3 className="text-h3 text-navy">{it.title}</h3>
                    <p className="mt-4 max-w-xl text-slate">{it.body}</p>
                    {'confirm' in it && it.confirm && (
                      <p className="mt-5 flex flex-wrap items-center gap-3 text-xs text-slate">
                        <StatusLabel status="toConfirm" />
                        <span>
                          {c.timeline.confirmLabel} {it.confirm}
                        </span>
                      </p>
                    )}
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Today: image pair with places */}
      <section aria-labelledby="story-today" className="section bg-paper">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="grid grid-cols-5 items-start gap-4 lg:col-span-6">
            <ImageReveal className="col-span-5 aspect-[4/3] sm:col-span-4">
              <Parallax amount={30} className="h-full">
                <Img name="showroom-interior" alt={c.today.imageAlt} fill sizes="(min-width: 1024px) 40vw, 90vw" />
              </Parallax>
            </ImageReveal>
            <ImageReveal className="col-span-3 col-start-3 -mt-12 aspect-square sm:col-span-3 sm:col-start-3 sm:-mt-16" delay={0.15}>
              <Img name="showroom-exterior" alt={c.today.detailAlt} fill sizes="30vw" />
            </ImageReveal>
            <StatusLabel status="illustrative" className="col-span-5 mt-2" />
          </div>
          <div className="lg:col-span-5 lg:col-start-8 lg:self-center">
            <Eyebrow>{c.today.eyebrow}</Eyebrow>
            <RevealText as="h2" id="story-today" text={c.today.title} className="mt-6 text-h2 text-navy" />
            <Reveal className="mt-8">
              <p className="text-lead text-slate">{c.today.body}</p>
              <ul className="mt-8 border-t border-line md:mt-10">
                {c.today.places.map((p) => (
                  <li key={p} className="flex items-center gap-4 border-b border-line min-h-11 py-3 text-navy md:py-4">
                    <span aria-hidden className="size-1.5 shrink-0 bg-gold" />
                    {p}
                  </li>
                ))}
              </ul>
              <Button to="/showrooms" variant="text" className="mt-8 md:mt-10">
                {c.today.cta}
              </Button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Next */}
      <section aria-labelledby="story-next" className="on-dark relative isolate overflow-hidden bg-navy py-16 text-white md:py-32">
        <div aria-hidden className="absolute inset-0 -z-10 opacity-25">
          <Img name="experience" alt="" fill sizes="100vw" />
        </div>
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/90 to-navy/50 rtl:bg-gradient-to-l" />
        <div className="container-site flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Eyebrow tone="light">{c.next.eyebrow}</Eyebrow>
            <RevealText as="h2" id="story-next" text={c.next.title} className="mt-6 text-h2 text-white" />
            <p className="mt-5 text-lead text-white/75">{c.next.body}</p>
          </div>
          <Button to="/about/vision-mission-values" variant="gold" size="lg">
            {c.next.cta}
          </Button>
        </div>
      </section>
    </>
  )
}
