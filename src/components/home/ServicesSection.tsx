import { motion } from 'motion/react'
import { Truck, Wrench, Ruler, MessagesSquare } from 'lucide-react'
import { Img } from '@/components/ui/Img'
import { Button } from '@/components/ui/Button'
import { SectionIntro } from '@/components/ui/Section'
import { StatusLabel } from '@/components/ui/StatusLabel'
import { Parallax } from '@/components/ui/Reveal'
import { useContent } from '@/lib/i18n'
import { home } from '@/content/home'
import { EASE, inView } from '@/lib/motion'

const icons = [Truck, Wrench, Ruler, MessagesSquare]

export function ServicesSection() {
  const c = useContent(home).services

  return (
    <section aria-labelledby="services-title" className="section bg-mist">
      <div className="container-site grid gap-10 md:gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionIntro id="services-title" eyebrow={c.eyebrow} title={c.title} />
            <Parallax amount={30} className="mt-8 aspect-[16/9] md:mt-12 md:aspect-[4/3]">
              <Img name="installation-service" alt={c.imageAlt} fill sizes="(min-width: 1024px) 40vw, 100vw" />
            </Parallax>
            <StatusLabel status="illustrative" className="mt-3" />
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <ul className="border-t border-navy/15">
            {c.items.map((s, i) => {
              const Icon = icons[i]
              return (
                <motion.li
                  key={s.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={inView}
                  transition={{ duration: 0.8, ease: EASE, delay: i * 0.08 }}
                  className="group grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 border-b border-navy/15 py-6 md:gap-x-10 md:py-11"
                >
                  <span className="grid size-12 place-items-center border md:size-14 border-navy/15 text-blue transition-colors duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-navy">
                    <Icon aria-hidden strokeWidth={1.3} className="size-6" />
                  </span>
                  <div>
                    <h3 className="text-h3 text-navy">{s.title}</h3>
                    <p className="mt-2 text-slate md:mt-3">{s.body}</p>
                    {s.proposed && <StatusLabel status="proposed" className="mt-4" />}
                  </div>
                </motion.li>
              )
            })}
          </ul>
          <Button to="/services" variant="primary" className="mt-8 md:mt-12">
            {c.cta}
          </Button>
        </div>
      </div>
    </section>
  )
}
