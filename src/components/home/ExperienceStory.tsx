import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { Img } from '@/components/ui/Img'
import { SectionIntro } from '@/components/ui/Section'
import { StatusLabel } from '@/components/ui/StatusLabel'
import { useContent } from '@/lib/i18n'
import { home } from '@/content/home'
import { EASE } from '@/lib/motion'

/**
 * The customer journey (verified: "from the first visit to the final setup").
 * Desktop: the photograph stays pinned while four steps scroll past; a gold line tracks progress.
 */
export function ExperienceStory() {
  const c = useContent(home).experience
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const progress = useTransform(scrollYProgress, [0, 1], [0, 1])
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1])

  return (
    <section aria-labelledby="experience-title" className="section bg-paper">
      <div className="container-site">
        <SectionIntro id="experience-title" eyebrow={c.eyebrow} title={c.title} lead={c.lead} />

        <div ref={ref} className="mt-10 grid gap-10 md:mt-20 lg:mt-28 lg:grid-cols-2 lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:h-[calc(100svh-9rem)] lg:self-start">
            <div className="relative aspect-[16/11] h-full w-full overflow-hidden lg:aspect-auto">
              <motion.div className="absolute inset-0" style={reduce ? undefined : { scale: imgScale }}>
                <Img name="experience" alt={c.imageAlt} fill sizes="(min-width: 1024px) 45vw, 100vw" />
              </motion.div>
              <StatusLabel status="illustrative" tone="dark" className="absolute start-4 bottom-4" />
            </div>
          </div>

          <ol className="relative grid gap-x-6 sm:grid-cols-2 lg:flex lg:flex-col lg:py-[8vh]">
            {/* progress rail */}
            <span aria-hidden className="absolute start-0 top-0 bottom-0 w-px bg-line" />
            <motion.span
              aria-hidden
              className="absolute start-0 top-0 bottom-0 w-px origin-top bg-gold"
              style={reduce ? undefined : { scaleY: progress }}
            />
            {c.steps.map((s, i) => (
              <motion.li
                key={s.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -20% 0px' }}
                transition={{ duration: 0.9, ease: EASE }}
                className="relative ps-6 pb-8 sm:pb-10 md:ps-10 lg:ps-16 lg:pb-[14vh] lg:last:pb-0"
              >
                <span className="font-display block text-4xl leading-none text-blue tabular-nums md:text-6xl lg:text-7xl">0{i + 1}</span>
                <h3 className="mt-3 text-h3 text-navy md:mt-6">{s.title}</h3>
                <p className="mt-2 max-w-md text-slate md:mt-4 md:text-lead">{s.body}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
