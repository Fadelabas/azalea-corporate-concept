import { useState, useId } from 'react'
import { news } from '@/content/news'
import { company } from '@/content/site'
import { ui } from '@/content/ui'
import { useContent } from '@/lib/i18n'
import { usePageMeta } from '@/lib/seo'
import { PageHero } from '@/components/ui/PageHero'
import { SectionIntro } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { StatusLabel } from '@/components/ui/StatusLabel'
import { SocialIcon } from '@/components/ui/SocialIcon'
import { Img } from '@/components/ui/Img'
import { cn } from '@/lib/cn'
import { Plus, Minus } from 'lucide-react'

type Cat = 'all' | 'collections' | 'showrooms' | 'community' | 'company'

export default function News() {
  const c = useContent(news)
  const t = useContent(ui)
  usePageMeta(c.meta)
  const [cat, setCat] = useState<Cat>('all')
  const [open, setOpen] = useState<string | null>(null)
  const uid = useId()

  const cats: Cat[] = ['all', 'collections', 'showrooms', 'community', 'company']
  const label = (k: Cat) => (k === 'all' ? c.all : c.categories[k])
  const [featured, ...rest] = c.items
  const list = cat === 'all' ? rest : c.items.filter((i) => i.category === cat)
  const showFeatured = cat === 'all'

  const toggle = (id: string) => setOpen((o) => (o === id ? null : id))

  return (
    <>
      <PageHero image="news-1" imageAlt={c.items[4].imageAlt} eyebrow={c.hero.eyebrow} title={c.hero.title} lead={c.hero.lead} crumbs={[{ label: c.hero.eyebrow }]} illustrative height="medium" />

      <section aria-labelledby="stories-title" className="section bg-paper">
        <div className="container-site">
          <h2 id="stories-title" className="sr-only">{c.hero.eyebrow}</h2>
          <StatusLabel status="demo" detailed />
          <p className="mt-4 max-w-2xl text-sm text-slate">{c.demoNote}</p>

          <div role="group" aria-label={c.filterLabel} className="mt-6 -mx-[var(--spacing-gutter)] flex gap-2 overflow-x-auto border-b border-navy/15 px-[var(--spacing-gutter)] pb-4 [scrollbar-width:none] md:mx-0 md:mt-10 md:flex-wrap md:overflow-visible md:px-0 md:pb-6 [&::-webkit-scrollbar]:hidden">
            {cats.map((k) => (
              <button
                key={k}
                type="button"
                aria-pressed={cat === k}
                onClick={() => { setCat(k); setOpen(null) }}
                className={cn('h-11 shrink-0 border px-4 text-sm whitespace-nowrap md:h-10 md:px-5 font-semibold transition-colors', cat === k ? 'border-navy bg-navy text-white' : 'border-navy/20 text-navy hover:border-navy')}
              >
                {label(k)}
              </button>
            ))}
          </div>

          {showFeatured && (
            <Reveal className="mt-6 grid gap-5 md:mt-12 md:gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:gap-16">
              <Img name={featured.image} alt={featured.imageAlt} sizes="(min-width:1024px) 55vw, 100vw" className="aspect-[16/10] w-full md:aspect-[4/3]" />
              <div>
                <p className="eyebrow text-blue-deep">{c.featuredLabel} · {c.categories[featured.category as keyof typeof c.categories]}</p>
                <h3 className="mt-3 text-h2 text-navy md:mt-4">{featured.title}</h3>
                <p className="mt-3 text-slate md:mt-4">{featured.excerpt}</p>
                <StatusLabel status="demo" className="mt-5" />
                <Expander id={`${uid}-${featured.id}`} open={open === featured.id} onToggle={() => toggle(featured.id)} body={featured.body} openLabel={c.read} closeLabel={c.hide} />
              </div>
            </Reveal>
          )}

          {list.length === 0 && <p className="mt-12 text-slate">{c.empty}</p>}
          <ul className="mt-10 grid gap-x-10 gap-y-10 md:mt-16 md:gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((it) => (
              <li key={it.id}>
                <Reveal>
                  <Img name={it.image} alt={it.imageAlt} sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 100vw" className="aspect-[3/2] w-full" />
                  <p className="eyebrow mt-4 text-blue-deep">{c.categories[it.category as keyof typeof c.categories]} · {c.sampleLabel}</p>
                  <h3 className="mt-2 text-h3 text-navy">{it.title}</h3>
                  <p className="mt-2 text-sm text-slate">{it.excerpt}</p>
                  <Expander id={`${uid}-${it.id}`} open={open === it.id} onToggle={() => toggle(it.id)} body={it.body} openLabel={c.read} closeLabel={c.hide} />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="follow-title" className="section on-dark bg-navy text-white">
        <div className="container-site grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-end">
          <SectionIntro id="follow-title" tone="light" eyebrow={c.follow.eyebrow} title={c.follow.title} lead={c.follow.lead} />
          <ul className="grid grid-cols-2 gap-px border border-white/20 bg-white/20">
            {company.social.map((s) => (
              <li key={s.id} className="bg-navy">
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-4 md:gap-4 md:p-5 transition-colors hover:bg-white/5">
                  <SocialIcon id={s.id} className="size-6 shrink-0 text-gold" />
                  <span>
                    <span className="block font-semibold">{s.label}</span>
                    <span dir="ltr" className="block text-start text-xs text-white/60">{s.handle}</span>
                  </span>
                  <span className="sr-only">{t.opensInNewTab}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

function Expander({ id, open, onToggle, body, openLabel, closeLabel }: { id: string; open: boolean; onToggle: () => void; body: string[]; openLabel: string; closeLabel: string }) {
  const Icon = open ? Minus : Plus
  return (
    <div className="mt-2 md:mt-5">
      <button type="button" aria-expanded={open} aria-controls={id} onClick={onToggle} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-navy hover:text-blue-deep">
        <Icon aria-hidden className="size-4" strokeWidth={1.6} />
        {open ? closeLabel : openLabel}
      </button>
      <div id={id} hidden={!open} className="mt-2 space-y-3 border-s-2 border-gold ps-4 text-base text-slate md:mt-4 md:text-sm">
        {body.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </div>
  )
}
