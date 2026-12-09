import { useSearchParams } from 'react-router'
import { PageHero } from '@/components/ui/PageHero'
import { useContent } from '@/lib/i18n'
import { usePageMeta } from '@/lib/seo'
import { careers, type DepartmentId } from '@/content/careers'
import { useJobs } from '@/components/careers/useJobs'
import { CareersIntro, ValueProposition, CareerDevelopment, CultureSection, Departments } from '@/components/careers/CareersSections'
import { JobBoard } from '@/components/careers/JobBoard'

export default function Careers() {
  const c = useContent(careers)
  const jobs = useJobs()
  const [params, setParams] = useSearchParams()
  usePageMeta({ title: c.meta.title, description: c.meta.description })

  function pickDepartment(d: DepartmentId) {
    const next = new URLSearchParams(params)
    next.set('dept', d)
    setParams(next, { replace: true, preventScrollReset: true })
    document.getElementById('opportunities')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <PageHero
        image="hero-careers"
        imageAlt={c.hero.imageAlt}
        eyebrow={c.hero.eyebrow}
        title={c.hero.title}
        lead={c.hero.lead}
        illustrative
        height="medium"
        crumbs={[{ label: c.meta.title }]}
      >
        <a href="#opportunities" className="inline-flex h-14 items-center bg-gold px-8 text-sm font-semibold tracking-wide text-navy transition-colors hover:bg-white">{c.hero.cta}</a>
      </PageHero>
      <CareersIntro />
      <ValueProposition />
      <CareerDevelopment />
      <CultureSection />
      <Departments jobs={jobs} onSelect={pickDepartment} />
      <JobBoard jobs={jobs} />
    </>
  )
}
