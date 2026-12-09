import { useState } from 'react'
import { privacy } from '@/content/privacy'
import { useContent } from '@/lib/i18n'
import { usePageMeta } from '@/lib/seo'
import { Eyebrow } from '@/components/ui/Section'
import { StatusLabel } from '@/components/ui/StatusLabel'
import { AlertTriangle, ChevronDown } from 'lucide-react'

export default function Privacy() {
  const c = useContent(privacy)
  usePageMeta(c.meta)
  const [tocOpen, setTocOpen] = useState(false)

  return (
    <>
      <header className="border-b border-navy/15 bg-paper pt-28 pb-8 md:pt-40 md:pb-20">
        <div className="container-site">
          <Eyebrow>{c.hero.eyebrow}</Eyebrow>
          <h1 className="mt-4 text-h1 text-navy">{c.hero.title}</h1>
          <StatusLabel status="proposed" className="mt-4 md:mt-6" />
          <div role="note" className="mt-5 flex max-w-3xl gap-3 border-s-2 border-gold bg-gold-soft/60 px-4 py-3 md:mt-8 md:gap-4 md:px-5 md:py-4 text-sm text-navy">
            <AlertTriangle aria-hidden className="mt-0.5 size-5 shrink-0 text-gold-deep" strokeWidth={1.6} />
            <p>
              <strong className="font-semibold">{c.notice.title}.</strong> {c.notice.body}
            </p>
          </div>
        </div>
      </header>

      <div className="container-site grid gap-6 py-8 md:gap-12 md:py-24 lg:grid-cols-[16rem_1fr] lg:gap-20">
        <nav aria-label={c.tocLabel} className="lg:sticky lg:top-28 lg:self-start">
          <button
            type="button"
            aria-expanded={tocOpen}
            aria-controls="privacy-toc"
            onClick={() => setTocOpen((o) => !o)}
            className="flex min-h-12 w-full items-center justify-between border border-navy/20 px-4 text-sm font-semibold text-navy lg:hidden"
          >
            {c.tocLabel}
            <ChevronDown aria-hidden className={`size-4 transition-transform ${tocOpen ? 'rotate-180' : ''}`} strokeWidth={1.6} />
          </button>
          <p className="eyebrow hidden text-muted lg:block">{c.tocLabel}</p>
          <ol id="privacy-toc" className={`mt-3 space-y-1 border-s border-navy/15 text-sm lg:mt-4 lg:block lg:space-y-3 ${tocOpen ? 'block' : 'hidden'}`}>
            {c.sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="-ms-px block border-s border-transparent py-2 ps-4 text-slate lg:py-0 hover:border-navy hover:text-navy">{s.title}</a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="max-w-3xl space-y-10 md:space-y-16">
          {c.sections.map((s, i) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`}>
              <h2 id={`${s.id}-h`} className="text-h2 text-navy">
                <span aria-hidden className="me-3 text-blue-deep">{String(i + 1).padStart(2, '0')}</span>
                {s.title}
              </h2>
              <p className="mt-3 text-slate md:mt-5">{s.intro}</p>
              {s.items.length > 0 && (
                <ul className="mt-4 space-y-3 text-slate md:mt-5">
                  {s.items.map((it) => (
                    <li key={it} className="flex gap-3 border-b border-navy/10 pb-3">
                      <span aria-hidden className="mt-2.5 h-px w-4 shrink-0 bg-gold-deep" />
                      {it}
                    </li>
                  ))}
                </ul>
              )}
              {s.id === 'outline' && (
                <ol className="mt-6 divide-y divide-navy/10 border-y border-navy/10">
                  {c.outline.map((o) => (
                    <li key={o.title} className="grid gap-1 py-4 md:grid-cols-[14rem_1fr] md:gap-8">
                      <h3 className="text-base font-semibold text-navy" style={{ fontFamily: 'var(--font-sans)' }}>{o.title}</h3>
                      <p className="text-slate">{o.body}</p>
                    </li>
                  ))}
                </ol>
              )}
            </section>
          ))}
          <p className="border-t border-navy/15 pt-6 text-sm text-muted">{c.footnote}</p>
        </div>
      </div>
    </>
  )
}
