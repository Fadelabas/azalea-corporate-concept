import { Button } from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/Section'
import { Reveal, RevealText } from '@/components/ui/Reveal'
import { useContent, useI18n } from '@/lib/i18n'
import { home, brandNames } from '@/content/home'

/**
 * Brand names as a slow typographic marquee (text only — no logos until usage is approved).
 * Pauses on hover; reduced-motion users get a static wrapped list.
 */
export function BrandsMarquee() {
  const c = useContent(home).brands
  const { isRtl } = useI18n()
  const row = [...brandNames, ...brandNames]

  return (
    <section aria-labelledby="brands-title" className="section overflow-hidden bg-paper">
      <div className="container-site grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
        <div className="max-w-2xl">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <RevealText id="brands-title" as="h2" text={c.title} className="mt-6 text-h2 text-navy" />
        </div>
        <Reveal>
          <Button to="/brands" variant="outline">
            {c.cta}
          </Button>
        </Reveal>
      </div>

      <div className="group relative mt-10 border-y border-line py-7 motion-reduce:hidden md:mt-16 md:py-10" aria-hidden>
        <div
          className="flex w-max gap-16 group-hover:[animation-play-state:paused]"
          style={{ animation: `${isRtl ? 'marquee-rtl' : 'marquee'} 60s linear infinite` }}
        >
          {row.map((b, i) => (
            <span key={i} className="font-display flex items-center gap-16 text-[clamp(2.25rem,1.5rem+2.5vw,4rem)] leading-none whitespace-nowrap text-navy/80" dir="ltr">
              {b}
              <span className="size-2 rotate-45 bg-gold" />
            </span>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 start-0 w-24 bg-gradient-to-r from-paper to-transparent rtl:bg-gradient-to-l" />
        <div className="pointer-events-none absolute inset-y-0 end-0 w-24 bg-gradient-to-l from-paper to-transparent rtl:bg-gradient-to-r" />
      </div>
      {/* Accessible / reduced-motion list */}
      <ul className="container-site mt-16 hidden flex-wrap gap-x-10 gap-y-4 motion-reduce:flex" aria-label={c.eyebrow}>
        {brandNames.map((b) => (
          <li key={b} className="font-display text-3xl text-navy" dir="ltr">
            {b}
          </li>
        ))}
      </ul>
      <ul className="sr-only motion-reduce:hidden" aria-label={c.eyebrow}>
        {brandNames.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>

      <p className="container-site mt-8 max-w-3xl text-xs leading-relaxed text-muted">{c.note}</p>
    </section>
  )
}
