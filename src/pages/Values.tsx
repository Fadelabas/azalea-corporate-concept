import { PageHero } from '@/components/ui/PageHero'
import { Img } from '@/components/ui/Img'
import { Button } from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/Section'
import { Reveal, RevealText } from '@/components/ui/Reveal'
import { StatusLabel } from '@/components/ui/StatusLabel'
import { useContent } from '@/lib/i18n'
import { usePageMeta } from '@/lib/seo'
import { aboutContent } from '@/content/about'

export default function Values() {
  const c = useContent(aboutContent).values
  usePageMeta(c.meta)

  return (
    <>
      <PageHero
        image="experience"
        imageAlt={c.hero.imageAlt}
        eyebrow={c.hero.eyebrow}
        title={c.hero.title}
        lead={c.hero.lead}
        crumbs={[{ label: c.crumbs.about, to: '/about' }, { label: c.crumbs.current }]}
        height="medium"
        illustrative
      />

      {/* Proposed notice */}
      <div className="border-b border-gold-deep/30 bg-gold-soft">
        <div className="container-site flex flex-col gap-3 py-4 md:flex-row md:items-center md:gap-6">
          <StatusLabel status="proposed" detailed className="shrink-0" />
          <p className="text-sm text-navy">{c.notice}</p>
        </div>
      </div>

      {/* Vision (dark block) */}
      <section aria-labelledby="vision-title" className="section on-dark bg-navy text-white">
        <div className="container-site">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Eyebrow tone="light">{c.vision.eyebrow}</Eyebrow>
            <StatusLabel status="proposed" tone="dark" />
          </div>
          <RevealText as="h2" id="vision-title" text={c.vision.statement} className="mt-8 max-w-5xl text-h1 md:mt-10 text-white" />
        </div>
      </section>

      {/* Mission */}
      <section aria-labelledby="mission-title" className="section bg-paper">
        <div className="container-site grid gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Eyebrow>{c.mission.eyebrow}</Eyebrow>
            <StatusLabel status="proposed" className="mt-5" />
          </div>
          <div className="lg:col-span-8">
            <RevealText as="h2" id="mission-title" text={c.mission.statement} className="text-h2 text-navy" />
          </div>
        </div>
      </section>

      {/* Values: large numbered list with a sticky image */}
      <section aria-labelledby="values-title" className="section bg-mist">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <Eyebrow>{c.valuesIntro.eyebrow}</Eyebrow>
              <RevealText as="h2" id="values-title" text={c.valuesIntro.title} className="mt-6 text-h2 text-navy" />
              <StatusLabel status="proposed" className="mt-6" />
              <div className="relative mt-10 hidden aspect-[4/5] lg:block">
                <Img name="customer-service" alt="" fill sizes="30vw" />
                <StatusLabel status="illustrative" tone="dark" className="absolute start-3 bottom-3" />
              </div>
            </div>
          </div>
          <ol className="border-t border-navy/15 lg:col-span-8">
            {c.values.map((v, i) => (
              <li key={v.title} className="border-b border-navy/15 py-8 md:py-14">
                <Reveal className="grid gap-2 sm:grid-cols-[6rem_1fr] sm:gap-8 md:grid-cols-[8rem_1fr]">
                  <span aria-hidden className="font-display text-[clamp(2.25rem,1.5rem+4vw,6rem)] leading-none text-blue/30">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="text-h3 text-navy">{v.title}</h3>
                    <p className="mt-4 max-w-lg text-slate">{v.body}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Closing */}
      <section aria-labelledby="values-closing" className="section bg-paper">
        <div className="container-site flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <RevealText as="h2" id="values-closing" text={c.closing.title} className="max-w-2xl text-h2 text-navy" />
          <div className="flex flex-wrap gap-4">
            <Button to="/services">{c.closing.cta}</Button>
            <Button to="/about/our-story" variant="outline">
              {c.closing.ctaSecondary}
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
