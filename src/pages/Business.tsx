import { business } from '@/content/business'
import { useContent } from '@/lib/i18n'
import { usePageMeta } from '@/lib/seo'
import { PageHero } from '@/components/ui/PageHero'
import { SectionIntro, Eyebrow } from '@/components/ui/Section'
import { Reveal, ImageReveal } from '@/components/ui/Reveal'
import { StatusLabel } from '@/components/ui/StatusLabel'
import { Button } from '@/components/ui/Button'
import { Img } from '@/components/ui/Img'
import { DemoForm, TextField, TextArea, SelectField, ConsentField } from '@/components/forms/DemoForm'

export default function Business() {
  const c = useContent(business)
  usePageMeta(c.meta)

  return (
    <>
      <PageHero
        image="business-partnerships"
        imageAlt={c.hero.imageAlt}
        eyebrow={c.hero.eyebrow}
        title={c.hero.title}
        lead={c.hero.lead}
        crumbs={[{ label: c.hero.crumb }]}
        illustrative
        height="medium"
      >
        <a href="#inquiry" className="inline-flex h-12 items-center bg-gold px-6 text-[0.8125rem] font-semibold tracking-wide text-navy transition-colors hover:bg-white">{c.hero.cta}</a>
      </PageHero>

      <section aria-labelledby="areas-title" className="section bg-paper">
        <div className="container-site">
          <SectionIntro id="areas-title" eyebrow={c.intro.eyebrow} title={c.intro.title} lead={c.intro.lead} />
          <Reveal className="mt-5 md:mt-8">
            <StatusLabel status="proposed" detailed />
          </Reveal>
          <ol className="mt-8 border-t md:mt-16 border-navy/15">
            {c.areas.map((a) => (
              <li key={a.n}>
                <Reveal className="grid gap-2 border-b border-navy/15 py-6 md:grid-cols-[6rem_1fr_1.2fr] md:items-baseline md:gap-10 md:py-10">
                  <span className="font-[family-name:var(--font-display)] text-2xl text-blue-deep md:text-3xl">{a.n}</span>
                  <h3 className="text-h3 text-navy">{a.title}</h3>
                  <p className="text-slate">{a.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
          <p className="mt-6 max-w-2xl text-sm text-muted md:mt-8">{c.proposedNote}</p>
        </div>
      </section>

      <section aria-labelledby="why-title" className="section bg-mist">
        <div className="container-site grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:items-start">
          <div className="lg:sticky lg:top-28">
            <ImageReveal className="aspect-[16/10] w-full lg:aspect-[4/5]">
              <Img name="showroom-interior" alt={c.why.imageAlt} fill sizes="(min-width:1024px) 45vw, 100vw" />
            </ImageReveal>
            <StatusLabel status="illustrative" className="mt-3" />
          </div>
          <div>
            <SectionIntro id="why-title" eyebrow={c.why.eyebrow} title={c.why.title} />
            <dl className="mt-6 divide-y md:mt-12 divide-navy/15 border-t border-navy/15">
              {c.why.points.map((p) => (
                <Reveal key={p.title} className="grid grid-cols-[3.5rem_1fr] items-baseline gap-4 py-5 sm:grid-cols-[7rem_1fr] sm:gap-6 sm:py-6">
                  <dt className="font-[family-name:var(--font-display)] text-3xl text-navy sm:text-5xl">{p.value}</dt>
                  <dd>
                    <p className="font-semibold text-navy">{p.title}</p>
                    <p className="mt-1 text-slate">{p.body}</p>
                  </dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section id="inquiry" aria-labelledby="inquiry-title" className="section bg-white">
        <div className="container-site grid gap-8 lg:grid-cols-[0.8fr_1.4fr] lg:gap-16">
          <div>
            <SectionIntro id="inquiry-title" eyebrow={c.form.eyebrow} title={c.form.title} lead={c.form.lead} />
            <p className="mt-6 text-sm text-slate md:mt-10">{c.form.careersPrompt}</p>
            <Button to="/careers" variant="text" className="mt-3">{c.form.careersCta}</Button>
          </div>
          <div>
            <Eyebrow className="sr-only">{c.form.eyebrow}</Eyebrow>
            <DemoForm kind="business" submitLabel={c.form.submit}>
              <TextField label={c.form.company} name="company" required autoComplete="organization" />
              <TextField label={c.form.name} name="name" required autoComplete="name" />
              <TextField label={c.form.role} name="role" autoComplete="organization-title" />
              <TextField label={c.form.email} name="email" type="email" required autoComplete="email" />
              <TextField label={c.form.phone} name="phone" type="tel" autoComplete="tel" />
              <SelectField label={c.form.type} name="type" required options={c.form.types} placeholder={c.form.typePlaceholder} />
              <TextArea label={c.form.message} name="message" required />
              <ConsentField name="consent" label={c.form.consent} />
            </DemoForm>
          </div>
        </div>
      </section>
    </>
  )
}
