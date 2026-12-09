import { ArrowUpRight } from 'lucide-react'
import { useContent } from '@/lib/i18n'
import { careers, type DepartmentId, type Job } from '@/content/careers'
import { Eyebrow, SectionIntro } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { Img } from '@/components/ui/Img'
import { StatusLabel } from '@/components/ui/StatusLabel'

/** Introduction: grounded facts in an editorial two-column layout. */
export function CareersIntro() {
  const c = useContent(careers).intro
  return (
    <section aria-labelledby="careers-intro" className="section bg-paper">
      <div className="container-site grid gap-8 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-6">
          <SectionIntro id="careers-intro" eyebrow={c.eyebrow} title={c.title} />
        </div>
        <Reveal className="lg:col-span-6 lg:pt-14">
          {c.body.map((p) => (
            <p key={p} className="mb-4 text-lead text-slate md:mb-6">
              {p}
            </p>
          ))}
          <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-2 border-t border-navy/15 pt-5 md:mt-10 md:gap-x-10 md:pt-6 text-sm font-semibold tracking-wide text-navy uppercase rtl:tracking-normal">
            {c.pillars.map((p) => (
              <li key={p} className="flex items-center gap-3">
                <span aria-hidden className="size-1.5 bg-gold" />
                {p}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

/** Employer value proposition (proposed): numbered typographic rows. */
export function ValueProposition() {
  const c = useContent(careers).evp
  return (
    <section aria-labelledby="evp-title" className="section bg-mist">
      <div className="container-site">
        <SectionIntro id="evp-title" eyebrow={c.eyebrow} title={c.title} lead={<StatusLabel status="proposed" detailed />} />
        <p className="sr-only">{c.note}</p>
        <ol className="mt-8 grid list-none gap-x-16 md:mt-16 border-t border-navy/15 md:grid-cols-2">
          {c.items.map((it, i) => (
            <li key={it.title} className="border-b border-navy/15 py-5 md:py-8">
              <Reveal delay={i * 0.06} className="grid grid-cols-[2.25rem_1fr] gap-3 md:grid-cols-[3rem_1fr] md:gap-4">
                <span aria-hidden className="font-display text-2xl text-gold-deep">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-h3 text-navy">{it.title}</h3>
                  <p className="mt-2 text-slate md:mt-3">{it.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/** Career development (proposed): a four-step path on a hairline timeline. */
export function CareerDevelopment() {
  const c = useContent(careers).development
  return (
    <section aria-labelledby="dev-title" className="section bg-paper">
      <div className="container-site">
        <SectionIntro id="dev-title" eyebrow={c.eyebrow} title={c.title} lead={<StatusLabel status="proposed" detailed />} />
        <ol className="mt-10 grid list-none grid-cols-2 gap-x-5 gap-y-8 md:mt-16 md:grid-cols-4 md:gap-0">
          {c.steps.map((s, i) => (
            <li key={s.label} className="relative border-t border-navy/20 pt-6 md:pt-8 md:pe-8">
              <span aria-hidden className="absolute -top-[5px] start-0 size-2.5 bg-gold" />
              <Reveal delay={i * 0.08}>
                <p className="text-xs font-semibold tracking-wide text-blue-deep uppercase rtl:tracking-normal">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-3 text-h3 text-navy">{s.label}</h3>
                <p className="mt-2 text-sm text-slate md:mt-3 md:text-base">{s.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/** Culture (proposed): the one dark block on the page. */
export function CultureSection() {
  const c = useContent(careers).culture
  return (
    <section aria-labelledby="culture-title" className="on-dark section bg-navy text-white">
      <div className="container-site grid items-center gap-8 lg:grid-cols-2 lg:gap-24">
        <div className="relative aspect-[16/10] overflow-hidden sm:aspect-[4/3] lg:aspect-[5/6]">
          <Img name={c.image} alt={c.imageAlt} fill sizes="(min-width: 1024px) 50vw, 100vw" />
          <StatusLabel status="illustrative" tone="dark" className="absolute end-4 bottom-4" />
        </div>
        <div>
          <SectionIntro id="culture-title" tone="light" eyebrow={c.eyebrow} title={c.title} lead={<StatusLabel status="proposed" tone="dark" detailed />} />
          <dl className="mt-8 border-t border-white/20 md:mt-12">
            {c.values.map((v) => (
              <div key={v.title} className="grid gap-1 border-b border-white/20 py-4 md:py-6 sm:grid-cols-[11rem_1fr] sm:gap-8">
                <dt className="font-display text-xl text-gold">{v.title}</dt>
                <dd className="text-white/75">{v.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

/** Departments as a typographic index with demo opening counts. */
export function Departments({ jobs, onSelect }: { jobs: Job[] | null; onSelect: (d: DepartmentId) => void }) {
  const c = useContent(careers).departments
  const ids = Object.keys(c.list) as DepartmentId[]
  return (
    <section aria-labelledby="dept-title" className="section bg-mist">
      <div className="container-site">
        <SectionIntro id="dept-title" eyebrow={c.eyebrow} title={c.title} lead={c.lead} />
        <ul className="mt-8 list-none border-t md:mt-14 border-navy/20">
          {ids.map((id, i) => {
            const n = jobs ? jobs.filter((j) => j.department === id).length : 0
            return (
              <li key={id} className="border-b border-navy/15">
                <button
                  type="button"
                  onClick={() => onSelect(id)}
                  className="group grid w-full grid-cols-[2.5rem_1fr_auto] items-center gap-4 min-h-14 py-4 text-start md:grid-cols-[4rem_1fr_14rem_8rem] md:py-7"
                >
                  <span aria-hidden className="text-sm text-muted">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="font-display text-xl text-navy transition-transform duration-500 group-hover:translate-x-2 md:text-4xl rtl:group-hover:-translate-x-2">
                    {c.list[id]}
                  </span>
                  <span className="hidden text-sm text-slate md:block">{jobs ? c.openings(n) : ''}</span>
                  <span className="inline-flex items-center justify-end gap-2 text-sm font-semibold text-navy">
                    <span className="md:hidden">{jobs ? n : ''}</span>
                    <span className="link-underline hidden pb-0.5 md:inline">{c.explore}</span>
                    <ArrowUpRight aria-hidden strokeWidth={1.5} className="size-4 rtl:-scale-x-100" />
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export { Eyebrow }
