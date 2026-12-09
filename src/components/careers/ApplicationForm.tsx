import { useId } from 'react'
import { FileUp, Lock } from 'lucide-react'
import { useContent } from '@/lib/i18n'
import { careers } from '@/content/careers'
import { ConsentField, DemoForm, TextArea, TextField } from '@/components/forms/DemoForm'
import { SectionIntro } from '@/components/ui/Section'
import { StatusLabel } from '@/components/ui/StatusLabel'

/** Job application demonstration. The CV area is deliberately disabled: no files are ever read. */
export function ApplicationForm({ jobTitle }: { jobTitle: string }) {
  const a = useContent(careers).apply
  const cvId = useId()
  return (
    <section id="apply" aria-labelledby="apply-title" className="section scroll-mt-24 bg-mist">
      <div className="container-site grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionIntro id="apply-title" eyebrow={a.eyebrow} title={a.title} lead={a.lead} />
          <p className="mt-6 text-sm font-semibold text-navy">{jobTitle}</p>
          <StatusLabel status="demo" className="mt-4" />
        </div>
        <div className="lg:col-span-8">
          <DemoForm kind="job-application" submitLabel={a.submit}>
            <TextField name="name" label={a.name} required autoComplete="name" />
            <TextField name="email" label={a.email} type="email" required autoComplete="email" />
            <TextField name="phone" label={a.phone} type="tel" autoComplete="tel" />
            <TextField name="link" label={a.link} type="url" placeholder={a.linkPlaceholder} />
            <TextArea name="cover" label={a.cover} placeholder={a.coverPlaceholder} />
            <div className="md:col-span-2">
              <p id={cvId} className="text-xs font-semibold tracking-wide text-navy uppercase rtl:tracking-normal rtl:text-sm">
                {a.cvLabel}
              </p>
              <div aria-disabled="true" className="mt-2 flex flex-col items-start gap-3 border border-dashed border-navy/25 bg-white/50 p-4 md:p-6 opacity-80 sm:flex-row sm:items-center">
                <FileUp aria-hidden className="size-6 shrink-0 text-muted" strokeWidth={1.4} />
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-2 font-semibold text-navy">
                    <Lock aria-hidden className="size-4" strokeWidth={1.6} />
                    {a.cvTitle}
                  </p>
                  <p className="mt-1 text-sm text-slate">{a.cvBody}</p>
                </div>
                <button type="button" disabled aria-describedby={cvId} className="h-11 w-full cursor-not-allowed sm:w-auto border border-navy/20 px-5 text-sm font-semibold text-muted">
                  {a.cvButton}
                </button>
              </div>
            </div>
            <ConsentField name="consent" label={a.consent} />
          </DemoForm>
        </div>
      </div>
    </section>
  )
}
