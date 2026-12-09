import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'
import { PageHero } from '@/components/ui/PageHero'
import { StatusLabel } from '@/components/ui/StatusLabel'
import { Img } from '@/components/ui/Img'
import { Button } from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/Section'
import { ImageReveal, Parallax, Reveal, RevealText } from '@/components/ui/Reveal'
import { ShopOnlineBand } from '@/components/ui/ShopOnlineBand'
import { Logo } from '@/components/ui/Logo'
import { useContent } from '@/lib/i18n'
import { usePageMeta } from '@/lib/seo'
import { aboutContent } from '@/content/about'
import { collections } from '@/content/collections'

export default function About() {
  const c = useContent(aboutContent).about
  const cols = useContent(collections)
  usePageMeta(c.meta)
  const [s1, s2] = c.identity.slogan.split('\n')

  return (
    <>
      <PageHero image="hero-about" imageAlt={c.hero.imageAlt} eyebrow={c.hero.eyebrow} title={c.hero.title} lead={c.hero.lead} crumbs={[{ label: c.crumb }]} illustrative />

      {/* Introduction */}
      <section aria-labelledby="about-intro" className="section bg-paper">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <Eyebrow>{c.intro.eyebrow}</Eyebrow>
            <RevealText as="h2" id="about-intro" text={c.intro.statement} className="mt-6 text-h2 text-navy md:mt-8" />
            <Reveal className="mt-8 space-y-5 md:mt-10 text-lead text-slate">
              {c.intro.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Reveal>
            <dl className="mt-10 grid md:mt-14 grid-cols-3 border-t border-line">
              {c.intro.facts.map((f) => (
                <div key={f.value} className="border-b border-line py-6 pe-3 md:py-8 md:pe-4 [&:not(:first-child)]:border-s [&:not(:first-child)]:ps-3 sm:[&:not(:first-child)]:ps-8">
                  <dd className="font-display text-[clamp(2rem,1.4rem+2vw,3.5rem)] leading-none text-blue">{f.value}</dd>
                  <dt className="mt-3 text-xs leading-relaxed text-slate sm:text-sm">{f.label}</dt>
                </div>
              ))}
            </dl>
          </div>
          <ImageReveal className="aspect-[4/3] sm:aspect-[16/10] lg:col-span-5 lg:col-start-8 lg:aspect-[3/4]">
            <Parallax amount={40} className="h-full">
              <Img name="home-decor" alt={c.intro.imageAlt} fill sizes="(min-width: 1024px) 40vw, 100vw" />
            </Parallax>
          </ImageReveal>
        </div>
      </section>

      {/* Business activities */}
      <section aria-labelledby="about-activities" className="section bg-mist">
        <div className="container-site">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Eyebrow>{c.activities.eyebrow}</Eyebrow>
              <RevealText as="h2" id="about-activities" text={c.activities.title} className="mt-6 text-h2 text-navy" />
            </div>
            <Reveal className="lg:col-span-4 lg:col-start-9">
              <p className="text-slate">{c.activities.lead}</p>
            </Reveal>
          </div>
          <ul className="mt-10 grid border-t border-navy/15 md:mt-14 md:grid-cols-2 md:gap-x-16">
            {cols.map((col) => (
              <li key={col.slug} className="border-b border-navy/15">
                <Link to={`/collections/${col.slug}`} className="group flex min-h-11 items-baseline gap-4 py-5 md:gap-5 md:py-6" aria-label={`${c.activities.open}: ${col.title}`}>
                  <span className="font-display w-8 shrink-0 text-sm text-blue-deep">{col.index}</span>
                  <span className="min-w-0 flex-1">
                    <span className="font-display block text-2xl text-navy transition-colors group-hover:text-blue-deep">{col.title}</span>
                    <span className="mt-1 block text-sm text-slate">{col.summary}</span>
                  </span>
                  <ArrowUpRight aria-hidden strokeWidth={1.4} className="size-5 shrink-0 self-center text-navy/40 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:text-navy rtl:-scale-x-100" />
                </Link>
              </li>
            ))}
          </ul>
          <Button to="/collections" variant="outline" className="mt-10 md:mt-12">
            {c.activities.cta}
          </Button>
        </div>
      </section>

      {/* Brand identity */}
      <section aria-labelledby="about-identity" className="section on-dark bg-navy text-white">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-14">
          <div className="lg:col-span-8">
            <Eyebrow tone="light" className="[&>span]:bg-gold">{c.identity.eyebrow}</Eyebrow>
            <p className="eyebrow mt-8 text-white/60 md:mt-10">{c.identity.sloganLabel}</p>
            <h2 id="about-identity" className="mt-4 text-h1 text-white">
              <span className="block">{s1}</span>
              <span className="block text-gold italic rtl:not-italic">{s2}</span>
            </h2>
          </div>
          <div className="lg:col-span-4">
            <Logo tone="light" />
            <p className="mt-8 text-white/75">{c.identity.body}</p>
            <div className="mt-8 flex gap-3" aria-label={`${c.identity.blue}, ${c.identity.gold}`}>
              <span className="flex items-center gap-3 border border-white/20 py-2 pe-4 ps-2 text-xs">
                <span aria-hidden className="size-6 bg-blue" />
                {c.identity.blue}
              </span>
              <span className="flex items-center gap-3 border border-white/20 py-2 pe-4 ps-2 text-xs">
                <span aria-hidden className="size-6 bg-gold" />
                {c.identity.gold}
              </span>
            </div>
            <p className="mt-6 text-xs text-white/60">{c.identity.logoNote}</p>
          </div>
        </div>
      </section>

      {/* Retail experience */}
      <section aria-labelledby="about-exp" className="section bg-paper">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="relative lg:col-span-5">
            <ImageReveal className="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[34rem]">
              <Img name="installation-service" alt={c.experience.imageAlt} fill sizes="(min-width: 1024px) 40vw, 100vw" />
            </ImageReveal>
            <StatusLabel status="illustrative" tone="dark" className="absolute start-4 bottom-4" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Eyebrow>{c.experience.eyebrow}</Eyebrow>
            <RevealText as="h2" id="about-exp" text={c.experience.title} className="mt-6 text-h2 text-navy" />
            <Reveal className="mt-8">
              <p className="text-lead text-slate">{c.experience.body}</p>
            </Reveal>
            <ol className="mt-10 border-t border-line md:mt-12">
              {c.experience.points.map((p, i) => (
                <li key={p.title} className="grid grid-cols-[3rem_1fr] gap-x-4 gap-y-2 border-b border-line py-5 sm:grid-cols-[3rem_10rem_1fr] md:py-6">
                  <span className="font-display text-blue-deep">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="font-display text-xl text-navy">{p.title}</h3>
                  <p className="col-span-2 col-start-2 text-sm text-slate sm:col-span-1 sm:col-start-auto">{p.body}</p>
                </li>
              ))}
            </ol>
            <Button to="/services" variant="text" className="mt-8 md:mt-10">
              {c.experience.cta}
            </Button>
          </div>
        </div>
      </section>

      {/* Teasers */}
      <section aria-labelledby="about-more" className="bg-paper pb-16 md:pb-32">
        <div className="container-site">
          <h2 id="about-more" className="sr-only">{c.teasers.eyebrow}</h2>
          <Eyebrow>{c.teasers.eyebrow}</Eyebrow>
          <div className="mt-8 grid border-t border-navy/15 md:grid-cols-2">
            {c.teasers.items.map((t) => (
              <Link key={t.to} to={t.to} className="group flex items-end justify-between gap-6 border-b border-navy/15 py-8 md:py-14 md:[&:not(:first-child)]:border-s md:[&:not(:first-child)]:ps-12 md:first:pe-12">
                <span>
                  <span className="font-display block text-3xl text-navy transition-colors group-hover:text-blue-deep md:text-4xl">{t.title}</span>
                  <span className="mt-3 block text-slate">{t.body}</span>
                </span>
                <ArrowUpRight aria-hidden strokeWidth={1.2} className="size-9 shrink-0 text-navy/40 transition-transform duration-500 group-hover:-translate-y-1 group-hover:text-navy rtl:-scale-x-100" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ShopOnlineBand />
    </>
  )
}
