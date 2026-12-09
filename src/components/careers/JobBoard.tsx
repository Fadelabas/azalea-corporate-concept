import { useId, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { useContent } from '@/lib/i18n'
import { careers, type Job } from '@/content/careers'
import { StatusLabel } from '@/components/ui/StatusLabel'
import { Eyebrow } from '@/components/ui/Section'
import { JobCard } from './JobCard'
import { cn } from '@/lib/cn'

const KEYS = ['q', 'dept', 'type', 'loc'] as const

const selectCls =
  'w-full cursor-pointer border-0 border-b border-navy/25 bg-transparent h-12 py-2 text-base text-ink focus:border-blue focus:outline-none focus:ring-0'

/**
 * Opportunities: search + filters. State lives in the URL (?q=&dept=&type=&loc=) so a filtered view is shareable.
 */
export function JobBoard({ jobs }: { jobs: Job[] | null }) {
  const c = useContent(careers)
  const b = c.board
  const [params, setParams] = useSearchParams()
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const q = params.get('q') ?? ''
  const dept = params.get('dept') ?? ''
  const type = params.get('type') ?? ''
  const loc = params.get('loc') ?? ''
  const active = KEYS.filter((k) => params.get(k)).length

  function set(key: (typeof KEYS)[number], value: string) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true, preventScrollReset: true })
  }
  function clear() {
    const next = new URLSearchParams(params)
    KEYS.forEach((k) => next.delete(k))
    setParams(next, { replace: true, preventScrollReset: true })
  }

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase()
    return (jobs ?? []).filter((j) => {
      if (dept && j.department !== dept) return false
      if (type && j.type !== type) return false
      if (loc && j.location !== loc) return false
      if (!needle) return true
      const hay = `${j.title} ${j.summary} ${c.departments.list[j.department]} ${b.locations[j.location]}`.toLowerCase()
      return hay.includes(needle)
    })
  }, [jobs, q, dept, type, loc, c, b])

  return (
    <section id="opportunities" aria-labelledby="opportunities-title" className="section scroll-mt-24 bg-paper">
      <div className="container-site">
        <Eyebrow>{b.eyebrow}</Eyebrow>
        <h2 id="opportunities-title" className="mt-6 text-h2 text-navy">
          {b.title}
        </h2>

        <div className="mt-6 max-w-3xl border-s-2 border-gold bg-gold-soft/60 px-4 py-4 md:mt-8 md:px-6 md:py-5">
          <StatusLabel status="demo" />
          <p className="mt-2 text-base font-semibold text-navy md:mt-3 md:text-lg">{b.demoNotice}</p>
          <p className="mt-1 text-sm text-slate">{b.demoDetail}</p>
        </div>

        <form role="search" aria-label={b.filtersLabel} onSubmit={(e) => e.preventDefault()} className="mt-8 md:mt-12">
          <div className="flex items-end gap-4">
            <div className="min-w-0 flex-1">
              <label htmlFor="job-search" className="text-xs font-semibold tracking-wide text-navy uppercase rtl:tracking-normal rtl:text-sm">
                {b.searchLabel}
              </label>
              <div className="relative mt-1">
                <Search aria-hidden className="pointer-events-none absolute start-0 top-1/2 size-5 -translate-y-1/2 text-muted" strokeWidth={1.5} />
                <input
                  id="job-search"
                  type="search"
                  value={q}
                  onChange={(e) => set('q', e.target.value)}
                  placeholder={b.searchPlaceholder}
                  className="w-full border-0 border-b border-navy/25 bg-transparent h-12 py-2 ps-8 text-base text-ink placeholder:text-muted/70 focus:border-blue focus:outline-none focus:ring-0"
                />
              </div>
            </div>
            <button
              type="button"
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => setOpen((o) => !o)}
              className="inline-flex h-12 shrink-0 items-center gap-2 border border-navy/25 px-4 text-sm font-semibold text-navy hover:border-navy md:hidden"
            >
              <SlidersHorizontal aria-hidden className="size-4" strokeWidth={1.6} />
              {b.filtersToggle}
              {active > 0 && <span className="bg-navy px-1.5 text-xs text-white">{active}</span>}
            </button>
          </div>

          <div id={panelId} className={cn('mt-4 grid grid-cols-2 gap-x-4 gap-y-4 md:mt-6 md:gap-6 md:grid md:grid-cols-3', open ? 'grid' : 'hidden')}>
            <div className="col-span-2 md:col-span-1">
              <label htmlFor="f-dept" className="text-xs font-semibold tracking-wide text-navy uppercase rtl:tracking-normal rtl:text-sm">
                {b.department}
              </label>
              <select id="f-dept" value={dept} onChange={(e) => set('dept', e.target.value)} className={selectCls}>
                <option value="">{b.allDepartments}</option>
                {Object.entries(c.departments.list).map(([id, label]) => (
                  <option key={id} value={id}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="f-type" className="text-xs font-semibold tracking-wide text-navy uppercase rtl:tracking-normal rtl:text-sm">
                {b.type}
              </label>
              <select id="f-type" value={type} onChange={(e) => set('type', e.target.value)} className={selectCls}>
                <option value="">{b.allTypes}</option>
                {Object.entries(b.types).map(([id, label]) => (
                  <option key={id} value={id}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="f-loc" className="text-xs font-semibold tracking-wide text-navy uppercase rtl:tracking-normal rtl:text-sm">
                {b.location}
              </label>
              <select id="f-loc" value={loc} onChange={(e) => set('loc', e.target.value)} className={selectCls}>
                <option value="">{b.allLocations}</option>
                {Object.entries(b.locations).map(([id, label]) => (
                  <option key={id} value={id}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 md:mt-6">
            <p role="status" aria-live="polite" className="text-sm font-semibold text-navy">
              {jobs ? b.count(results.length) : ''}
            </p>
            {active > 0 && (
              <button type="button" onClick={clear} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-blue-deep">
                <X aria-hidden className="size-4" strokeWidth={1.6} />
                <span className="link-underline pb-0.5">{b.clear}</span>
              </button>
            )}
          </div>
        </form>

        <div className="mt-4 md:mt-8">
          {!jobs ? (
            <div aria-hidden className="h-64 animate-pulse bg-mist" />
          ) : results.length === 0 ? (
            <div className="border-y border-navy/15 py-12 text-center md:py-20">
              <h3 className="text-h3 text-navy">{b.emptyTitle}</h3>
              <p className="mx-auto mt-4 max-w-md text-slate">{b.emptyBody}</p>
              <button type="button" onClick={clear} className="mt-8 inline-flex h-12 items-center bg-navy px-6 text-sm font-semibold text-white hover:bg-blue-deep">
                {b.reset}
              </button>
            </div>
          ) : (
            <motion.ul layout="position" className="list-none">
              <AnimatePresence mode="popLayout" initial={false}>
                {results.map((j) => (
                  <JobCard key={j.slug} job={j} />
                ))}
              </AnimatePresence>
            </motion.ul>
          )}
        </div>
      </div>
    </section>
  )
}
