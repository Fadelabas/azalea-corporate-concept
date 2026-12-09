import { Info } from 'lucide-react'
import { Eyebrow, SectionIntro } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'
import { Reveal, RevealText } from '@/components/ui/Reveal'
import { useContent } from '@/lib/i18n'
import { usePageMeta } from '@/lib/seo'
import { brandsPage } from '@/content/brands'
import { brandNames } from '@/content/home'
import { ui } from '@/content/ui'
import { SHOP_URL } from '@/lib/paths'

export default function Brands() {
  const c = useContent(brandsPage)
  const t = useContent(ui)
  usePageMeta(c.meta)

  return (
    <>
      <section aria-labelledby="brands-title" className="bg-paper px-0 pt-28 pb-12 md:pt-48 md:pb-24">
        <div className="container-site">
          <nav aria-label="Breadcrumb">
            <ol className="mb-6 flex items-center md:mb-8 gap-2 text-xs text-muted">
              <li>{t.home}</li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-navy">{c.eyebrow}</li>
            </ol>
          </nav>
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <RevealText id="brands-title" as="h1" immediate text={c.title} className="mt-5 max-w-4xl text-h1 md:mt-6 text-navy" />
          <Reveal delay={0.4}>
            <p className="mt-6 max-w-2xl text-lead md:mt-8 text-slate">{c.lead}</p>
          </Reveal>
          <ul aria-label={c.eyebrow} dir="ltr" className="font-display mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-navy/15 pt-8 md:mt-16 md:gap-x-8 md:gap-y-3 md:pt-10 text-[clamp(1.75rem,1.1rem+3vw,3.5rem)] leading-tight text-navy/80">
            {brandNames.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="brands-groups" className="section bg-mist">
        <div className="container-site">
          <SectionIntro id="brands-groups" eyebrow={c.groupsEyebrow} title={c.groupsTitle} />
          <div className="mt-10 border-t md:mt-14 border-navy/15">
            {c.groups.map((g) => (
              <Reveal key={g.title} className="grid gap-3 border-b border-navy/15 py-6 md:grid-cols-12 md:py-8 md:gap-10">
                <div className="md:col-span-5">
                  <h3 className="text-h3 text-navy">{g.title}</h3>
                  <p className="mt-2 text-sm text-muted">{g.note}</p>
                </div>
                <ul dir="ltr" className="font-display flex flex-wrap items-baseline gap-x-6 gap-y-1 text-2xl text-navy sm:text-3xl md:gap-x-8 md:col-span-7 md:text-4xl rtl:justify-end">
                  {g.brands.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="brands-disclaimer" className="section bg-paper">
        <div className="container-site">
          <div className="border border-gold-deep/40 bg-gold-soft/50 p-6 sm:p-8 md:p-12">
            <h2 id="brands-disclaimer" className="flex items-center gap-3 text-h3 text-navy">
              <Info aria-hidden className="size-6 text-blue-deep" strokeWidth={1.5} />
              {c.disclaimerTitle}
            </h2>
            <div className="mt-5 grid gap-4 text-slate md:mt-6 md:gap-6 md:grid-cols-3">
              {c.disclaimer.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <div className="mt-12 flex flex-col gap-8 md:mt-20 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-h2 text-navy">{c.cta.title}</h2>
              <p className="mt-4 text-lead text-slate">{c.cta.body}</p>
            </div>
            <div className="flex flex-wrap gap-3 sm:gap-4">
              <Button to={SHOP_URL} size="lg">
                {c.cta.button}
              </Button>
              <Button to="/collections" variant="outline" size="lg">
                {c.cta.secondary}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
