import { Img } from '@/components/ui/Img'
import { Button } from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/Section'
import { Parallax, Reveal, RevealText } from '@/components/ui/Reveal'
import { StatusLabel } from '@/components/ui/StatusLabel'
import { useContent } from '@/lib/i18n'
import { home } from '@/content/home'

/** Business partnerships (split editorial) followed by a full-bleed careers invitation. */
export function BusinessCareers() {
  const h = useContent(home)
  const b = h.business
  const c = h.careers

  return (
    <>
      <section aria-labelledby="business-title" className="section bg-paper">
        <div className="container-site grid items-center gap-10 md:gap-14 lg:grid-cols-2 lg:gap-24">
          <Parallax amount={40} className="aspect-[16/10] sm:aspect-[4/3] lg:aspect-[5/6]">
            <Img name="business-partnerships" alt={b.imageAlt} fill sizes="(min-width: 1024px) 50vw, 100vw" />
          </Parallax>
          <div>
            <Eyebrow>{b.eyebrow}</Eyebrow>
            <RevealText id="business-title" as="h2" text={b.title} className="mt-6 text-h2 text-navy" />
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-lg text-lead text-slate">{b.body}</p>
              <StatusLabel status="proposed" className="mt-6" />
              <div className="mt-10">
                <Button to="/business" variant="primary" size="lg">
                  {b.cta}
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section aria-labelledby="careers-title" className="on-dark relative isolate overflow-hidden bg-navy-950 text-white">
        <Parallax amount={70} className="absolute inset-0 -z-10">
          <Img name="hero-careers" alt={c.imageAlt} fill sizes="100vw" />
        </Parallax>
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/85 via-navy-950/55 to-navy-950/10 rtl:bg-gradient-to-l" />
        <div className="container-site flex min-h-[min(70svh,36rem)] flex-col justify-end py-16 md:min-h-[80svh] md:justify-center md:py-28">
          <div className="max-w-2xl">
            <Eyebrow tone="light">{c.eyebrow}</Eyebrow>
            <RevealText id="careers-title" as="h2" text={c.title} className="mt-6 text-h1 text-white" />
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-lg text-lead text-white/80">{c.body}</p>
              <div className="mt-10">
                <Button to="/careers" variant="gold" size="lg">
                  {c.cta}
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
        <StatusLabel status="illustrative" tone="dark" className="absolute end-[var(--spacing-gutter)] bottom-6" />
      </section>
    </>
  )
}
