import { Link, useParams } from 'react-router'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { PageHero } from '@/components/ui/PageHero'
import { Img } from '@/components/ui/Img'
import { Button } from '@/components/ui/Button'
import { Eyebrow, SectionIntro } from '@/components/ui/Section'
import { Reveal, ImageReveal } from '@/components/ui/Reveal'
import { useContent } from '@/lib/i18n'
import { usePageMeta } from '@/lib/seo'
import { collections, findCollection } from '@/content/collections'
import { collectionDetailPage } from '@/content/collections-page'
import { SHOP_URL } from '@/lib/paths'
import NotFound from './NotFound'

export default function CollectionDetail() {
  const { slug } = useParams()
  const list = useContent(collections)
  const d = useContent(collectionDetailPage)
  const item = findCollection(list, slug)
  usePageMeta({ title: item?.title ?? d.crumbs, description: item?.intro ?? '' })
  if (!item) return <NotFound />

  const idx = list.indexOf(item)
  const prev = list[(idx - 1 + list.length) % list.length]
  const next = list[(idx + 1) % list.length]
  const others = list.filter((x) => x.slug !== item.slug)

  return (
    <>
      <PageHero
        image={item.image}
        imageAlt={`${d.imageAlt} ${item.title}`}
        eyebrow={item.kicker}
        title={item.title}
        lead={item.summary}
        crumbs={[{ label: d.crumbs, to: '/collections' }, { label: item.title }]}
        height="medium"
      />

      <section aria-labelledby="cd-intro" className="section bg-paper">
        <div className="container-site grid gap-8 md:gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow>{item.index}</Eyebrow>
            <Reveal>
              <h2 id="cd-intro" className="mt-4 font-display text-h3 md:mt-6 text-navy">
                {item.intro}
              </h2>
            </Reveal>
          </div>
          <Reveal className="space-y-5 text-slate lg:col-span-5 lg:pt-14">
            {item.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="cd-includes" className="bg-mist section">
        <div className="container-site grid gap-10 md:gap-12 lg:grid-cols-12 lg:gap-20">
          <div className="grid grid-cols-2 gap-3 md:gap-4 lg:col-span-6">
            {item.gallery.map((g, i) => (
              <ImageReveal key={g} className={i === 0 ? 'relative aspect-[4/5] md:aspect-[3/4]' : 'relative mt-8 aspect-[4/5] md:mt-12 md:aspect-[3/4]'}>
                <Img name={g} alt="" fill sizes="(min-width: 1024px) 25vw, 50vw" />
              </ImageReveal>
            ))}
          </div>
          <div className="lg:col-span-6">
            <SectionIntro id="cd-includes" eyebrow={d.includes.eyebrow} title={d.includes.title} />
            <ul className="mt-8 border-t border-navy/15 md:mt-10">
              {item.includes.map((inc) => (
                <li key={inc} className="flex min-h-11 items-center gap-4 border-b border-navy/15 py-3 text-navy md:py-4">
                  <Check aria-hidden className="size-4 shrink-0 text-blue-deep" strokeWidth={1.8} />
                  {inc}
                </li>
              ))}
            </ul>
            <p className="mt-8 border-s-2 border-gold ps-4 text-sm text-slate">
              <strong className="font-semibold text-navy">{d.assortment.label}: </strong>
              {d.assortment.text}
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="cd-online" className="on-dark section bg-navy text-white">
        <div className="container-site grid gap-10 md:gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionIntro id="cd-online" tone="light" eyebrow={d.online.eyebrow} title={d.online.title} lead={item.storeCategories.length ? d.online.body : d.online.none} />
            {item.storeCategories.length > 0 && (
              <ul className="mt-8 flex flex-wrap gap-2">
                {item.storeCategories.map((cat) => (
                  <li key={cat} className="border border-white/25 px-3 py-2 text-sm text-white/85">
                    {cat}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="flex flex-wrap gap-3 sm:gap-4 lg:col-span-5 lg:justify-end">
            <Button to={SHOP_URL} variant="gold" size="lg">
              {d.online.cta}
            </Button>
            <Button to="/showrooms" variant="outline-light" size="lg">
              {d.visit}
            </Button>
          </div>
        </div>
      </section>

      <nav aria-label={d.crumbs} className="border-b border-navy/10 bg-paper">
        <div className="container-site grid grid-cols-2 divide-x divide-navy/10 rtl:divide-x-reverse">
          <Link to={`/collections/${prev.slug}`} className="group py-6 pe-3 md:py-8 md:pe-4">
            <span className="flex items-center gap-2 text-xs tracking-wider text-muted uppercase rtl:tracking-normal">
              <ArrowLeft aria-hidden className="flip-rtl size-4" /> {d.prev}
            </span>
            <span className="font-display mt-2 block text-xl text-navy group-hover:text-blue-deep md:text-3xl">{prev.title}</span>
          </Link>
          <Link to={`/collections/${next.slug}`} className="group py-6 ps-3 text-end md:py-8 md:ps-4">
            <span className="flex items-center justify-end gap-2 text-xs tracking-widest text-muted uppercase rtl:tracking-normal">
              {d.next} <ArrowRight aria-hidden className="flip-rtl size-4" />
            </span>
            <span className="font-display mt-2 block text-xl text-navy group-hover:text-blue-deep md:text-3xl">{next.title}</span>
          </Link>
        </div>
      </nav>

      <section aria-labelledby="cd-others" className="section bg-paper">
        <div className="container-site">
          <SectionIntro id="cd-others" eyebrow={d.others.eyebrow} title={d.others.title} />
        </div>
        <ul className="no-scrollbar mt-8 flex md:mt-12 snap-x gap-4 overflow-x-auto px-[var(--spacing-gutter)] pb-2">
          {others.map((o) => (
            <li key={o.slug} className="w-[60vw] max-w-[18rem] shrink-0 snap-start">
              <Link to={`/collections/${o.slug}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Img name={o.image} alt="" fill sizes="18rem" imgClassName="transition-transform duration-700 group-hover:scale-105" />
                </div>
                <p className="mt-3 text-xs font-semibold text-blue-deep tabular-nums">{o.index}</p>
                <p className="font-display text-xl text-navy">{o.title}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
