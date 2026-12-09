import { Link } from 'react-router'
import { ArrowRight, MapPin } from 'lucide-react'
import { motion } from 'motion/react'
import { useContent } from '@/lib/i18n'
import { careers, type Job } from '@/content/careers'

/** Editorial job row: hairline-ruled, typographic, with the mandatory "Demonstration" tag. */
export function JobCard({ job }: { job: Job }) {
  const c = useContent(careers)
  const b = c.board
  return (
    <motion.li
      layout="position"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="border-t border-navy/15 last:border-b"
    >
      <Link
        to={`/careers/${job.slug}`}
        className="group grid gap-3 py-6 md:grid-cols-[1fr_auto] md:items-center md:gap-10 md:py-10"
      >
        <div className="min-w-0">
          <p className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold tracking-wide text-blue-deep uppercase rtl:tracking-normal">
            <span>{c.departments.list[job.department]}</span>
            <span className="border border-gold-deep/40 bg-gold-soft px-2 py-0.5 text-[11px] text-navy">{b.tag}</span>
          </p>
          <h3 className="mt-2 text-h3 text-navy transition-colors group-hover:text-blue-deep">{job.title}</h3>
          <p className="mt-2 line-clamp-2 max-w-2xl text-slate md:mt-3 md:line-clamp-none">{job.summary}</p>
          <p className="mt-3 flex flex-wrap md:mt-5 items-center gap-x-6 gap-y-2 text-sm text-muted">
            <span className="inline-flex items-center gap-2">
              <MapPin aria-hidden className="size-4" strokeWidth={1.5} />
              {b.locations[job.location]}
            </span>
            <span>{b.types[job.type]}</span>
          </p>
        </div>
        <span className="inline-flex items-center gap-3 text-sm font-semibold text-navy">
          <span className="link-underline pb-1">{b.view}</span>
          <ArrowRight aria-hidden strokeWidth={1.6} className="flip-rtl size-4 transition-transform duration-500 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
        </span>
      </Link>
    </motion.li>
  )
}
