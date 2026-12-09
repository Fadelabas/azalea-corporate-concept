import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { PageHero } from '@/components/ui/PageHero'
import { Img } from '@/components/ui/Img'
import { Button } from '@/components/ui/Button'
import { SectionIntro } from '@/components/ui/Section'
import { Reveal, ImageReveal } from '@/components/ui/Reveal'
import { ShopOnlineBand } from '@/components/ui/ShopOnlineBand'
import { useContent } from '@/lib/i18n'
import { usePageMeta } from '@/lib/seo'
import { collectionsPage } from '@/content/collections-page'
import { collections } from '@/content/collections'
import { cn } from '@/lib/cn'

export default function Collections() {
  const c = useContent(collectionsPage)
  const list = useContent(collections)
  usePageMeta(c.meta)

  return (
    <>
      <PageHero
        image="hero-collections"
        imageAlt={c.hero.imageAlt}
        eyebrow={c.hero.eyebrow}
        title={c.hero.title}
        lead={c.hero.lead}
        crumbs={[{ label: c.hero.crumb }]}
      />

      <section aria-labelledby="col-intro" className="section bg-paper pb-0!">
        <div className="container-site">
          <SectionIntro id="col-intro" eyebrow={c.intro.eyebrow} title={c.intro.title} lead={c.intro.body} />
        </div>
      </section>

      <section aria-label={c.hero.eyebrow} className="bg-paper py-12 md:py-24">
        <ol className="container-site space-y-14 md:space-y-32">
          {list.map((item, i) => {
            const flip = i % 2 === 1
            const big = i % 3 === 0
            return (
              <li key={item.slug} className="grid items-center gap-6 md:grid-cols-12 md:gap-12">
                <Link
                  to={`/collections/${item.slug}`}
                  className={cn('group block md:col-span-7', flip && 'md:order-2', !big && 'md:col-span-6')}
                  aria-label={item.title}
                  tabIndex={-1}
                >
                  <ImageReveal className={cn('relative w-full', big ? 'aspect-[4/3]' : 'aspect-[4/3] md:aspect-[1/1]')}>
                    <Img name={item.image} alt="" fill sizes="(min-width: 768px) 55vw, 100vw" imgClassName="transition-transform duration-[1.4s] group-hover:scale-105" />
                  </ImageReveal>
                </Link>
                <Reveal className={cn('md:col-span-5', !big && 'md:col-span-5 md:col-start-8', flip && big && 'md:order-1', flip && !big && 'md:col-start-1 md:row-start-1')}>
                  <p className="font-display text-5xl leading-none text-navy/20 tabular-nums md:text-8xl md:text-navy/15">{item.index}</p>
                  <p className="eyebrow mt-3 text-blue-deep md:mt-6">{item.kicker}</p>
                  <h2 className="mt-4 text-h2 text-navy">
                    <Link to={`/collections/${item.slug}`} className="hover:text-blue-deep">
                      {item.title}
                    </Link>
                  </h2>
                  <p className="mt-4 max-w-md text-lead md:mt-5 text-slate">{item.summary}</p>
                  <Link to={`/collections/${item.slug}`} className="link-underline mt-6 inline-flex min-h-11 items-center gap-3 pb-1 md:mt-8 text-sm font-semibold text-navy">
                    {c.view}
                    <ArrowRight aria-hidden className="flip-rtl size-4" strokeWidth={1.6} />
                  </Link>
                </Reveal>
              </li>
            )
          })}
        </ol>
      </section>

      <section aria-labelledby="col-close" className="border-t border-navy/10 bg-mist py-12 md:py-20">
        <div className="container-site flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionIntro id="col-close" eyebrow={c.closing.eyebrow} title={c.closing.title} />
          <Reveal className="shrink-0">
            <Button to="/showrooms" variant="outline">
              {c.closing.visit}
            </Button>
          </Reveal>
        </div>
      </section>
      <ShopOnlineBand />
    </>
  )
}
