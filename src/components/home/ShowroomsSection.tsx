import { motion } from 'motion/react'
import { MapPin, Navigation, Phone } from 'lucide-react'
import { Img } from '@/components/ui/Img'
import { Button } from '@/components/ui/Button'
import { SectionIntro } from '@/components/ui/Section'
import { StatusLabel } from '@/components/ui/StatusLabel'
import { ImageReveal } from '@/components/ui/Reveal'
import { useContent } from '@/lib/i18n'
import { home } from '@/content/home'
import { showrooms, company } from '@/content/site'
import { ui } from '@/content/ui'
import { EASE, inView } from '@/lib/motion'

/** Dark editorial block: flagship image + the three verified locations as a typographic list. */
export function ShowroomsSection() {
  const c = useContent(home).showrooms
  const t = useContent(ui)
  const rooms = useContent(showrooms)

  return (
    <section aria-labelledby="showrooms-title" className="on-dark section bg-navy text-white">
      <div className="container-site">
        <div className="grid gap-10 md:gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionIntro id="showrooms-title" tone="light" eyebrow={c.eyebrow} title={c.title} lead={c.lead} />
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Button to="/showrooms" variant="gold">
                {c.cta}
              </Button>
              <a href={company.phone.href} className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-white">
                <Phone aria-hidden className="size-4 text-gold" strokeWidth={1.6} />
                <span dir="ltr">{company.phone.intl}</span>
              </a>
            </div>
            <p className="mt-6 text-xs text-white/50">{c.hoursNote}</p>
          </div>

          <div className="lg:col-span-7">
            <ImageReveal className="relative aspect-[16/10]">
              <Img name="showroom-interior" alt={c.imageAlt} fill sizes="(min-width: 1024px) 58vw, 100vw" />
            </ImageReveal>
            <div className="mt-3 flex justify-end">
              <StatusLabel status="illustrative" tone="dark" />
            </div>

            <ul className="mt-6 border-t border-white/15 md:mt-10">
              {rooms.map((r, i) => (
                <motion.li
                  key={r.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={inView}
                  transition={{ duration: 0.8, ease: EASE, delay: i * 0.08 }}
                  className="group grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-1 border-b border-white/15 py-5 md:gap-x-5 md:py-6"
                >
                  <MapPin aria-hidden className="size-5 text-gold" strokeWidth={1.5} />
                  <div>
                    <p className="font-display text-2xl text-white md:text-3xl">
                      {r.name}
                      {r.flagship && (
                        <span className="ms-3 inline-block translate-y-[-4px] border border-gold/60 px-2 py-0.5 align-middle font-sans text-[10px] font-semibold tracking-widest text-gold uppercase rtl:tracking-normal">
                          {c.flagshipBadge}
                        </span>
                      )}
                    </p>
                    <p className="text-sm text-white/60">
                      {r.area !== r.name ? `${r.area}, ` : ''}
                      {r.region}
                    </p>
                  </div>
                  <a
                    href={r.mapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 text-sm font-semibold text-white/80 transition-colors hover:text-gold"
                  >
                    <Navigation aria-hidden className="size-4" strokeWidth={1.6} />
                    <span className="hidden sm:inline">{t.getDirections}</span>
                    <span className="sr-only">
                      {r.name} {t.opensInNewTab}
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
