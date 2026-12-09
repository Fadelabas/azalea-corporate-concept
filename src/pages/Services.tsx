import { useState } from 'react'
import { Plus } from 'lucide-react'
import { PageHero } from '@/components/ui/PageHero'
import { Img } from '@/components/ui/Img'
import { Button } from '@/components/ui/Button'
import { SectionIntro } from '@/components/ui/Section'
import { StatusLabel } from '@/components/ui/StatusLabel'
import { Reveal, ImageReveal } from '@/components/ui/Reveal'
import { useContent } from '@/lib/i18n'
import { usePageMeta } from '@/lib/seo'
import { servicesPage } from '@/content/services'
import { company } from '@/content/site'
import { SHOP_URL } from '@/lib/paths'
import { cn } from '@/lib/cn'

function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <div className="border-t border-navy/15">
      {items.map((it, i) => {
        const isOpen = open === i
        return (
          <div key={it.q} className="border-b border-navy/15">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${i}`}
                id={`faq-btn-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between min-h-11 gap-4 py-5 text-start font-display text-lg sm:gap-6 sm:py-6 sm:text-xl text-navy md:text-2xl"
              >
                {it.q}
                <Plus aria-hidden className={cn('size-5 shrink-0 transition-transform duration-300', isOpen && 'rotate-45')} strokeWidth={1.5} />
              </button>
            </h3>
            <div id={`faq-panel-${i}`} role="region" aria-labelledby={`faq-btn-${i}`} hidden={!isOpen} className="pb-5 pe-8 text-slate md:pb-6 md:pe-10">
              {it.a}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default function Services() {
  const c = useContent(servicesPage)
  usePageMeta(c.meta)

  const action = (to?: string) => {
    if (to === 'shop') return { href: SHOP_URL, label: c.list.shopCta }
    if (to === 'phone') return { href: company.phone.href, label: `${c.list.phoneCta} · ${company.phone.intl}` }
    if (to === 'business') return { href: '/business', label: c.list.businessCta }
    return null
  }

  return (
    <>
      <PageHero
        image="delivery-service"
        imageAlt={c.hero.imageAlt}
        eyebrow={c.hero.eyebrow}
        title={c.hero.title}
        lead={c.hero.lead}
        crumbs={[{ label: c.hero.crumb }]}
        illustrative
      />

      <section aria-labelledby="svc-list" className="section bg-paper">
        <div className="container-site">
          <SectionIntro id="svc-list" eyebrow={c.list.eyebrow} title={c.list.title} />
          <ol className="mt-10 space-y-12 md:mt-16 md:space-y-24">
            {c.list.items.slice(0, 4).map((s, i) => {
              const a = action('to' in s ? s.to : undefined)
              const flip = i % 2 === 1
              return (
                <li key={s.id} className="grid items-center gap-6 md:grid-cols-12 md:gap-14">
                  <ImageReveal className={cn('relative aspect-[4/3] md:col-span-6', flip && 'md:order-2')}>
                    <Img name={s.image} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" />
                  </ImageReveal>
                  <Reveal className="md:col-span-6">
                    <p aria-hidden className="font-display text-5xl leading-none text-navy/20 md:text-6xl md:text-navy/15 tabular-nums">{String(i + 1).padStart(2, '0')}</p>
                    <h3 className="mt-3 text-h2 text-navy md:mt-4">{s.title}</h3>
                    {s.status === 'proposed' && <StatusLabel status="proposed" className="mt-4" />}
                    <p className="mt-4 max-w-lg text-lead md:mt-5 text-slate">{s.body}</p>
                    {a && (
                      <div className="mt-6 md:mt-8">
                        <Button to={a.href} variant="outline" className="max-w-full whitespace-normal text-start">
                          {a.label}
                        </Button>
                      </div>
                    )}
                  </Reveal>
                </li>
              )
            })}
          </ol>
          {/* Supporting services: compact editorial grid, no imagery, to keep the page rhythm tight. */}
          <ol start={5} className="mt-14 grid gap-px border border-navy/15 bg-navy/15 md:mt-32 md:grid-cols-2">
            {c.list.items.slice(4).map((s, i) => {
              const a = action('to' in s ? s.to : undefined)
              return (
                <li key={s.id} className="flex min-w-0 flex-col bg-paper p-6 sm:p-8 md:p-12">
                  <Reveal delay={i * 0.06} className="flex h-full flex-col">
                    <p aria-hidden className="text-xs font-semibold tracking-widest text-gold-deep tabular-nums">{String(i + 5).padStart(2, '0')}</p>
                    <h3 className="mt-4 text-h3 text-navy md:mt-5">{s.title}</h3>
                    {s.status === 'proposed' && <StatusLabel status="proposed" className="mt-4" />}
                    <p className="mt-4 max-w-md text-slate">{s.body}</p>
                    {a && (
                      <div className="mt-auto pt-8">
                        <Button to={a.href} variant="text" className="max-w-full whitespace-normal text-start">
                          {a.label}
                        </Button>
                      </div>
                    )}
                  </Reveal>
                </li>
              )
            })}
          </ol>
        </div>
      </section>

      <section aria-labelledby="svc-process" className="bg-mist section">
        <div className="container-site">
          <SectionIntro id="svc-process" eyebrow={c.process.eyebrow} title={c.process.title} />
          <ol className="mt-10 grid gap-0 border-t md:mt-14 border-navy/15 sm:grid-cols-2 lg:grid-cols-4">
            {c.process.steps.map((s, i) => (
              <li key={s.title} className="border-b border-navy/15 py-6 sm:pe-8 md:py-8 lg:border-b-0 lg:border-e lg:last:border-e-0 lg:px-8 lg:first:ps-0">
                <p className="text-xs font-semibold text-blue-deep tabular-nums">{String(i + 1).padStart(2, '0')}</p>
                <p className="font-display mt-2 text-2xl md:mt-3 md:text-3xl text-navy">{s.title}</p>
                <p className="mt-3 text-sm text-slate">{s.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-6"><StatusLabel status="proposed" /></div>
        </div>
      </section>

      <section aria-labelledby="svc-faq" className="section bg-paper">
        <div className="container-site grid gap-8 md:gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionIntro id="svc-faq" eyebrow={c.faq.eyebrow} title={c.faq.title} />
          </div>
          <div className="lg:col-span-8">
            <Faq items={c.faq.items} />
          </div>
        </div>
      </section>

      <section aria-labelledby="svc-cta" className="on-dark section bg-navy text-white">
        <div className="container-site flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionIntro id="svc-cta" tone="light" title={c.cta.title} lead={c.cta.body} />
          <div className="flex flex-wrap gap-3 sm:gap-4">
            <Button to="/contact" variant="gold" size="lg">
              {c.cta.contact}
            </Button>
            <Button to="/showrooms" variant="outline-light" size="lg">
              {c.cta.showrooms}
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
