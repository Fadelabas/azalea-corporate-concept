import { Link } from 'react-router'
import { notfound } from '@/content/notfound'
import { useContent } from '@/lib/i18n'
import { usePageMeta } from '@/lib/seo'
import { Eyebrow } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'
import { SHOP_URL } from '@/lib/paths'

export default function NotFound() {
  const c = useContent(notfound)
  usePageMeta(c.meta)
  const [l1, l2] = c.title.split('\n')

  return (
    <section aria-labelledby="nf-title" className="relative overflow-hidden bg-paper pt-32 pb-14 md:pt-40 md:pb-32">
      <span aria-hidden dir="ltr" className="pointer-events-none absolute -top-4 end-0 select-none font-[family-name:var(--font-display)] text-[clamp(8rem,38vw,34rem)] leading-none text-navy/[0.05]">
        {c.code}
      </span>
      <div className="container-site relative">
        <Eyebrow>{c.eyebrow}</Eyebrow>
        <p aria-hidden dir="ltr" className="mt-4 md:mt-8 font-[family-name:var(--font-display)] text-[clamp(4.5rem,18vw,13rem)] leading-[0.9] text-navy">{c.code}</p>
        <h1 id="nf-title" className="mt-4 md:mt-6 text-h1 text-navy">
          <span className="block">{l1}</span>
          <span className="block text-blue-deep italic rtl:not-italic">{l2}</span>
        </h1>
        <p className="mt-4 max-w-xl text-lead md:mt-6 text-slate">{c.body}</p>

        <nav aria-label={c.linksTitle} className="mt-8 max-w-2xl md:mt-14 border-t border-navy/15">
          {c.links.map((l) => (
            <Link key={l.to} to={l.to} className="group flex items-center justify-between border-b border-navy/15 py-4 font-[family-name:var(--font-display)] text-xl md:py-5 md:text-2xl text-navy transition-colors hover:text-blue-deep">
              {l.label}
              <span aria-hidden className="flip-rtl transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1">→</span>
            </Link>
          ))}
        </nav>
        <Button to={SHOP_URL} variant="primary" className="mt-8 md:mt-10">{c.shop}</Button>
      </div>
    </section>
  )
}
