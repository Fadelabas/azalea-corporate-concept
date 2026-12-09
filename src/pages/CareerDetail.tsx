import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router'
import { ArrowLeft, Check, Link2, MapPin } from 'lucide-react'
import { useContent, useI18n } from '@/lib/i18n'
import { usePageMeta } from '@/lib/seo'
import { careers } from '@/content/careers'
import { getJob, type Job } from '@/services/careers'
import { useJobs } from '@/components/careers/useJobs'
import { ApplicationForm } from '@/components/careers/ApplicationForm'
import { StatusLabel } from '@/components/ui/StatusLabel'
import { Eyebrow } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { JobCard } from '@/components/careers/JobCard'
import NotFound from './NotFound'

function List({ title, items, id }: { title: string; items: string[]; id: string }) {
  return (
    <section aria-labelledby={id} className="border-t border-navy/15 py-7 md:py-10">
      <h2 id={id} className="text-h3 text-navy">
        {title}
      </h2>
      <ul className="mt-4 list-none space-y-2.5 md:mt-6 md:space-y-3">
        {items.map((i) => (
          <li key={i} className="flex gap-4 text-slate">
            <span aria-hidden className="mt-2.5 h-px w-4 shrink-0 bg-gold-deep" />
            {i}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default function CareerDetail() {
  const { slug = '' } = useParams()
  const { lang } = useI18n()
  const c = useContent(careers)
  const [job, setJob] = useState<Job | null | undefined>(undefined)
  const all = useJobs()
  const [copied, setCopied] = useState(false)
  const bodyRef = useRef<HTMLDivElement>(null)
  const [showBar, setShowBar] = useState(false)

  useEffect(() => {
    let live = true
    getJob(lang, slug).then((j) => live && setJob(j))
    return () => {
      live = false
    }
  }, [lang, slug])

  useEffect(() => {
    const el = bodyRef.current
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([e]) => setShowBar(e.isIntersecting), { rootMargin: '0px 0px -80px 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [job])

  usePageMeta({
    title: job ? job.title : c.meta.title,
    description: job ? job.summary : c.meta.description,
  })

  if (job === undefined) return <div className="container-site section min-h-[70svh] pt-40" aria-busy="true" />
  if (job === null) return <NotFound />

  const d = c.detail
  const b = c.board
  const related = (all ?? []).filter((j) => j.slug !== job.slug).sort((a, z) => Number(z.department === job.department) - Number(a.department === job.department)).slice(0, 2)

  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <>
      <header className="bg-paper pt-28 pb-8 md:pt-44 md:pb-14">
        <div className="container-site">
          <Link to="/careers#opportunities" className="inline-flex items-center gap-2 text-sm font-semibold text-blue-deep">
            <ArrowLeft aria-hidden className="flip-rtl size-4" strokeWidth={1.6} />
            <span className="link-underline pb-0.5">{d.back}</span>
          </Link>
          <Eyebrow className="mt-6 md:mt-10">{c.departments.list[job.department]}</Eyebrow>
          <h1 className="mt-4 max-w-4xl md:mt-6 text-h1 text-navy">{job.title}</h1>
          <p className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1 text-slate md:mt-6 md:gap-x-8">
            <span className="inline-flex items-center gap-2">
              <MapPin aria-hidden className="size-4" strokeWidth={1.5} />
              {b.locations[job.location]}
            </span>
            <span>{b.types[job.type]}</span>
          </p>
          <div className="mt-5 max-w-2xl border-s-2 border-gold bg-gold-soft/60 px-4 py-3 md:mt-8 md:px-5 md:py-4">
            <StatusLabel status="demo" />
            <p className="mt-2 text-sm font-semibold text-navy">{d.demoNotice}</p>
          </div>
          <a href="#apply" className="mt-5 flex h-12 items-center justify-center bg-navy px-8 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-blue-deep lg:hidden">
            {d.apply}
          </a>
        </div>
      </header>

      <div ref={bodyRef} className="bg-paper pb-12 md:pb-24">
        <div className="container-site grid gap-8 lg:grid-cols-12 lg:gap-20">
          <article className="lg:col-span-8">
            <Reveal>
              <section aria-labelledby="role-about" className="pb-7 md:pb-10">
                <h2 id="role-about" className="text-h3 text-navy">
                  {d.about}
                </h2>
                <p className="mt-4 text-lead text-slate md:mt-6">{job.about}</p>
              </section>
            </Reveal>
            <List id="role-resp" title={d.responsibilities} items={job.responsibilities} />
            <List id="role-qual" title={d.qualifications} items={job.qualifications} />
            <section aria-labelledby="role-offer" className="border-t border-navy/15 py-7 md:py-10">
              <h2 id="role-offer" className="text-h3 text-navy">
                {d.offers}
              </h2>
              <StatusLabel status="proposed" className="mt-3" />
              <ul className="mt-4 list-none space-y-2.5 md:mt-6 md:space-y-3">
                {job.offers.map((i) => (
                  <li key={i} className="flex gap-4 text-slate">
                    <span aria-hidden className="mt-2.5 h-px w-4 shrink-0 bg-gold-deep" />
                    {i}
                  </li>
                ))}
              </ul>
            </section>
          </article>

          <aside aria-label={d.summary} className="lg:col-span-4">
            <div className="border border-navy/15 bg-white p-5 md:p-8 lg:sticky lg:top-28">
              <h2 className="text-h3 text-navy">{d.summary}</h2>
              <dl className="mt-4 divide-y divide-navy/10 text-sm">
                {[
                  [b.department, c.departments.list[job.department]],
                  [b.location, b.locations[job.location]],
                  [b.type, b.types[job.type]],
                ].map(([k, v]) => (
                  <div key={k} className="grid gap-1 py-3">
                    <dt className="text-xs font-semibold tracking-wide text-muted uppercase rtl:tracking-normal">{k}</dt>
                    <dd className="text-navy">{v}</dd>
                  </div>
                ))}
              </dl>
              <a href="#apply" className="mt-5 hidden h-14 items-center justify-center bg-navy px-8 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-blue-deep lg:flex">
                {d.apply}
              </a>
              <button type="button" onClick={copy} className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-blue-deep lg:mt-4">
                {copied ? <Check aria-hidden className="size-4" /> : <Link2 aria-hidden className="size-4" strokeWidth={1.6} />}
                <span className="link-underline pb-0.5">{copied ? d.copied : d.share}</span>
              </button>
              <span role="status" aria-live="polite" className="sr-only">
                {copied ? d.copied : ''}
              </span>
            </div>
          </aside>
        </div>
      </div>

      <div
        aria-hidden={!showBar}
        className={`fixed inset-x-0 bottom-0 z-30 border-t border-navy/15 bg-white/95 px-[var(--spacing-gutter)] pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-300 lg:hidden ${showBar ? 'translate-y-0' : 'pointer-events-none translate-y-full'}`}
      >
        <a href="#apply" tabIndex={showBar ? 0 : -1} className="flex h-12 items-center justify-center bg-navy text-sm font-semibold tracking-wide text-white">
          {d.apply}
        </a>
      </div>

      <ApplicationForm jobTitle={job.title} />

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="section bg-paper">
          <div className="container-site">
            <h2 id="related-title" className="text-h2 text-navy">
              {d.related}
            </h2>
            <ul className="mt-6 list-none md:mt-10">
              {related.map((j) => (
                <JobCard key={j.slug} job={j} />
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  )
}
