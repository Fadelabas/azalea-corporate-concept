import { Link } from 'react-router'
import { ArrowUpRight, Phone, MapPin, ArrowUp } from 'lucide-react'
import { Logo } from '@/components/ui/Logo'
import { SocialIcon } from '@/components/ui/SocialIcon'
import { useContent } from '@/lib/i18n'
import { footer, company, showrooms } from '@/content/site'
import { collections } from '@/content/collections'
import { ui } from '@/content/ui'
import { SHOP_URL } from '@/lib/paths'

export function Footer() {
  const f = useContent(footer)
  const t = useContent(ui)
  const cols = useContent(collections)
  const rooms = useContent(showrooms)

  return (
    <footer className="on-dark relative bg-navy-950 text-white">
      <div className="container-site pt-16 pb-8 md:pt-24 md:pb-10">
        {/* Signature line */}
        <div className="grid gap-8 border-b border-white/10 pb-10 md:gap-12 md:pb-16 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <Logo tone="light" />
            <p className="font-display mt-7 text-[clamp(2.25rem,1.4rem+4vw,5.5rem)] md:mt-10 leading-[1] text-white rtl:leading-[1.3]">{f.tagline}</p>
            <p className="mt-4 max-w-lg text-sm text-white/60 md:mt-6 md:text-base">{f.intro}</p>
          </div>
          <div className="flex flex-col gap-4 lg:items-end">
            <a
              href={SHOP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-14 items-center gap-3 bg-gold px-8 text-sm font-semibold tracking-wide text-navy transition-colors hover:bg-white"
            >
              {t.shopOnline}
              <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100" />
              <span className="sr-only">{t.opensInNewTab}</span>
            </a>
            <span className="text-xs text-white/60" dir="ltr">azaleaonline.com</span>
          </div>
        </div>

        {/* Link grid */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-10 md:gap-12 md:py-16 lg:grid-cols-[1fr_1fr_1fr_1.3fr]">
          {f.groups.map((g) => (
            <nav key={g.title} aria-label={g.title}>
              <h2 className="eyebrow text-gold">{g.title}</h2>
              <ul className="mt-5 space-y-1 md:mt-6 md:space-y-3">
                {g.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="link-underline inline-block py-1.5 text-sm text-white/70 hover:text-white md:py-0">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <nav aria-label={t.allCollections} className="hidden sm:block">
            <h2 className="eyebrow text-gold">{t.allCollections}</h2>
            <ul className="mt-6 space-y-3">
              {cols.map((c) => (
                <li key={c.slug}>
                  <Link to={`/collections/${c.slug}`} className="link-underline text-sm text-white/70 hover:text-white">
                    {c.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="col-span-2 sm:col-span-1">
            <h2 className="eyebrow text-gold">{f.contactTitle}</h2>
            <a href={company.phone.href} className="group mt-6 flex items-start gap-3 text-white/80 hover:text-white">
              <Phone aria-hidden className="mt-1 size-4 shrink-0 text-gold" strokeWidth={1.6} />
              <span>
                <span className="block text-xs text-white/50">{f.phoneLabel}</span>
                <span dir="ltr" className="text-lg">{company.phone.intl}</span>
              </span>
            </a>
            <h3 className="eyebrow mt-8 text-white/50 md:mt-10">{f.showroomsTitle}</h3>
            <ul className="mt-4 space-y-3">
              {rooms.map((r) => (
                <li key={r.id}>
                  <a href={r.mapsHref} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-3 text-sm text-white/70 hover:text-white">
                    <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-gold" strokeWidth={1.6} />
                    <span>
                      {r.name}
                      {r.name !== r.area && <span className="text-white/60"> — {r.area}</span>}
                      <span className="sr-only"> {t.getDirections} {t.opensInNewTab}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <Link to="/contact" className="link-underline mt-6 inline-block text-sm font-semibold text-gold">
              {f.contactLink}
            </Link>
            <h3 className="eyebrow mt-8 text-white/50 md:mt-10">{f.followTitle}</h3>
            <ul className="mt-4 flex gap-2">
              {company.social.map((s) => (
                <li key={s.id}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${s.label} ${t.opensInNewTab}`}
                    className="grid size-11 place-items-center border border-white/15 text-white/80 transition-colors hover:border-gold hover:bg-gold hover:text-navy"
                  >
                    <SocialIcon id={s.id} className="size-[18px]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Legal */}
        <div className="flex flex-col gap-6 border-t border-white/10 pt-8 text-xs text-white/50 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-2">
            <p className="text-white/80">
              <span aria-hidden className="me-2 inline-block size-1.5 translate-y-[-1px] rounded-full bg-gold" />
              {f.concept}
            </p>
            <p>{f.rights}</p>
            <p>{f.credit}</p>
          </div>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="link-underline hover:text-white">
              {f.privacy}
            </Link>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0 })}
              className="inline-flex items-center gap-2 hover:text-white"
            >
              {t.backToTop}
              <ArrowUp aria-hidden className="size-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
