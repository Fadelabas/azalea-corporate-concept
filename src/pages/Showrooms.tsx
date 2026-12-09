import { Link } from 'react-router'
import { MapPin, Phone, Clock } from 'lucide-react'
import { PageHero } from '@/components/ui/PageHero'
import { Img } from '@/components/ui/Img'
import { Button } from '@/components/ui/Button'
import { Eyebrow, SectionIntro } from '@/components/ui/Section'
import { StatusLabel } from '@/components/ui/StatusLabel'
import { Reveal, ImageReveal, RevealText } from '@/components/ui/Reveal'
import { useContent } from '@/lib/i18n'
import { usePageMeta } from '@/lib/seo'
import { showroomsPage } from '@/content/showrooms-page'
import { showrooms, company, type Showroom } from '@/content/site'
import { collections } from '@/content/collections'
import { ui } from '@/content/ui'
import { SHOP_URL } from '@/lib/paths'
import { cn } from '@/lib/cn'

type Copy = typeof showroomsPage.en
type Labels = Copy['labels']

function Details({ room, l, dark }: { room: Showroom; l: Labels; dark?: boolean }) {
  const t = useContent(ui)
  const rule = dark ? 'border-white/15' : 'border-navy/15'
  const muted = dark ? 'text-white/60' : 'text-muted'
  return (
    <dl className={cn('mt-6 border-t text-sm md:mt-8', rule)}>
      <div className={cn('grid grid-cols-[6rem_1fr] gap-3 sm:grid-cols-[7rem_1fr] sm:gap-4 border-b py-4', rule)}>
        <dt className={cn('flex items-center gap-2', muted)}>
          <MapPin aria-hidden className="size-4" strokeWidth={1.5} />
          {l.location}
        </dt>
        <dd>
          {room.area !== room.name ? `${room.name}, ${room.area}` : room.area}
          <span className={cn('block', muted)}>{room.region}</span>
        </dd>
      </div>
      <div className={cn('grid grid-cols-[6rem_1fr] gap-3 sm:grid-cols-[7rem_1fr] sm:gap-4 border-b py-4', rule)}>
        <dt className={cn('flex items-center gap-2', muted)}>
          <Clock aria-hidden className="size-4" strokeWidth={1.5} />
          {l.hours}
        </dt>
        <dd className="flex flex-wrap items-center gap-x-3 gap-y-2">
          {l.hoursValue}
          <StatusLabel status="toConfirm" tone={dark ? 'dark' : 'light'} />
        </dd>
      </div>
      <div className={cn('grid grid-cols-[6rem_1fr] gap-3 sm:grid-cols-[7rem_1fr] sm:gap-4 border-b py-4', rule)}>
        <dt className={cn('flex items-center gap-2', muted)}>
          <Phone aria-hidden className="size-4" strokeWidth={1.5} />
          {l.call}
        </dt>
        <dd>
          <a href={company.phone.href} dir="ltr" className="link-underline">
            {company.phone.intl}
          </a>
          <span className={cn('block text-xs', muted)}>{l.phone}</span>
        </dd>
      </div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-6">
        <Button to={room.mapsHref} variant={dark ? 'gold' : 'primary'}>
          {t.getDirections}
          <span className="sr-only"> — {room.name}</span>
        </Button>
        <Button to={company.phone.href} variant={dark ? 'outline-light' : 'outline'} arrow={false}>
          {t.call}
        </Button>
      </div>
    </dl>
  )
}

export default function Showrooms() {
  const c = useContent(showroomsPage)
  const t = useContent(ui)
  const rooms = useContent(showrooms)
  const list = useContent(collections)
  usePageMeta(c.meta)

  const flagship = rooms.find((r) => r.flagship)!
  const others = rooms.filter((r) => !r.flagship)
  const texts = { cascada: c.flagshipText, baalbeck: c.baalbeckText, sour: c.sourText } as Record<string, Copy['flagshipText']>

  return (
    <>
      <PageHero
        image="hero-showrooms"
        imageAlt={c.hero.imageAlt}
        eyebrow={c.hero.eyebrow}
        title={c.hero.title}
        lead={c.hero.lead}
        crumbs={[{ label: c.hero.crumb }]}
        illustrative
      />

      {/* Quick location index */}
      <section aria-labelledby="sr-intro" className="section bg-paper">
        <div className="container-site grid gap-10 md:gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionIntro id="sr-intro" eyebrow={c.intro.eyebrow} title={c.intro.title} lead={c.intro.body} />
          </div>
          <ul className="border-t border-navy/15 lg:col-span-7 lg:mt-4">
            {rooms.map((r, i) => (
              <li key={r.id} className="border-b border-navy/15">
                <a href={`#room-${r.id}`} className="group grid grid-cols-[2rem_1fr_auto] sm:grid-cols-[2.5rem_1fr_auto] items-baseline gap-3 py-5 sm:gap-4">
                  <span className="text-xs font-semibold text-blue-deep tabular-nums">0{i + 1}</span>
                  <span>
                    <span className="font-display block text-2xl text-navy md:text-3xl">{r.name}</span>
                    <span className="text-sm text-muted">
                      {r.area !== r.name ? `${r.area}, ` : ''}
                      {r.region}
                    </span>
                  </span>
                  <span className="text-xs font-semibold tracking-widest text-blue-deep uppercase rtl:tracking-normal">
                    {r.flagship ? c.labels.flagship : c.labels.showroom}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Flagship: dark, large treatment */}
      <section id={`room-${flagship.id}`} aria-labelledby="room-title-cascada" className="on-dark relative scroll-mt-28 overflow-hidden bg-navy text-white">
        <div className="grid lg:grid-cols-12">
          <div className="relative min-h-[17rem] sm:min-h-[26rem] lg:col-span-7 lg:min-h-[44rem]">
            <ImageReveal className="absolute inset-0">
              <Img name={flagship.image} alt={`${flagship.name}, ${flagship.area}`} fill sizes="(min-width: 1024px) 58vw, 100vw" />
            </ImageReveal>
            <StatusLabel status="illustrative" tone="dark" className="absolute start-5 bottom-5" />
          </div>
          <div className="px-[var(--spacing-gutter)] py-12 sm:py-16 lg:col-span-5 lg:py-24 lg:pe-[max(var(--spacing-gutter),calc((100vw-88rem)/2+var(--spacing-gutter)))]">
            <Eyebrow tone="light">{c.labels.flagship}</Eyebrow>
            <RevealText id="room-title-cascada" as="h2" text={texts.cascada.title} className="mt-6 text-h2 text-white" />
            <div className="mt-6 space-y-4 text-white/75">
              {texts.cascada.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <Details room={flagship} l={c.labels} dark />
          </div>
        </div>
      </section>

      {/* Other showrooms: alternating */}
      {others.map((r, i) => {
        const tx = texts[r.id]
        return (
          <section
            key={r.id}
            id={`room-${r.id}`}
            aria-labelledby={`room-title-${r.id}`}
            className={cn('section scroll-mt-28', i % 2 === 0 ? 'bg-paper' : 'bg-mist')}
          >
            <div className="container-site grid items-center gap-8 md:gap-12 lg:grid-cols-12 lg:gap-20">
              <div className={cn('lg:col-span-6', i % 2 === 1 && 'lg:order-2')}>
                <ImageReveal className="relative aspect-[4/3] w-full">
                  <Img name={r.image} alt={`${r.name}, ${r.area}`} fill sizes="(min-width: 1024px) 50vw, 100vw" />
                </ImageReveal>
                <div className="mt-3 flex justify-end">
                  <StatusLabel status="illustrative" />
                </div>
              </div>
              <div className="lg:col-span-6">
                <Eyebrow>
                  {c.labels.index} 0{i + 2}
                </Eyebrow>
                <RevealText id={`room-title-${r.id}`} as="h2" text={tx.title} className="mt-6 text-h2 text-navy" />
                <div className="mt-6 space-y-4 text-slate">
                  {tx.body.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                <Details room={r} l={c.labels} />
              </div>
            </div>
          </section>
        )
      })}
      <p className="bg-mist px-[var(--spacing-gutter)] pb-10 text-center text-xs text-muted">{c.labels.mapNote}</p>

      {/* In-store strip */}
      <section aria-labelledby="sr-instore" className="section bg-paper">
        <div className="container-site">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <SectionIntro id="sr-instore" eyebrow={c.inStore.eyebrow} title={c.inStore.title} lead={c.inStore.note} />
            <Reveal className="shrink-0">
              <Button to="/collections" variant="outline">
                {c.inStore.cta}
              </Button>
            </Reveal>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4 md:mt-14 md:gap-x-5 md:gap-y-10">
            {list.map((item) => (
              <li key={item.slug}>
                <Link to={`/collections/${item.slug}`} className="group block">
                  <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[3/4]">
                    <Img name={item.image} alt="" fill sizes="(min-width: 640px) 22vw, 46vw" imgClassName="transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <p className="mt-3 text-xs font-semibold text-blue-deep tabular-nums">{item.index}</p>
                  <p className="font-display text-xl text-navy">{item.title}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section aria-labelledby="sr-visit" className="section border-t border-navy/10 bg-mist">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <SectionIntro id="sr-visit" eyebrow={c.visit.eyebrow} title={c.visit.title} lead={c.visit.body} />
          </div>
          <Reveal className="flex flex-wrap gap-3 sm:gap-4 lg:col-span-4 lg:justify-end">
            <Button to="/contact" variant="primary" size="lg">
              {c.visit.cta}
            </Button>
            <Button to={SHOP_URL} variant="outline" size="lg">
              {c.visit.secondary}
            </Button>
          </Reveal>
        </div>
        <span className="sr-only">{t.opensInNewTab}</span>
      </section>
    </>
  )
}
