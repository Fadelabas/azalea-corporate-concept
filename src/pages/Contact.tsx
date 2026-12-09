import { contact } from '@/content/contact'
import { company, showrooms } from '@/content/site'
import { ui } from '@/content/ui'
import { useContent } from '@/lib/i18n'
import { usePageMeta } from '@/lib/seo'
import { PageHero } from '@/components/ui/PageHero'
import { SectionIntro } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { StatusLabel } from '@/components/ui/StatusLabel'
import { Button } from '@/components/ui/Button'
import { SocialIcon } from '@/components/ui/SocialIcon'
import { DemoForm, TextField, TextArea, SelectField, ConsentField } from '@/components/forms/DemoForm'
import { Phone, MapPin } from 'lucide-react'

export default function Contact() {
  const c = useContent(contact)
  const t = useContent(ui)
  const rooms = useContent(showrooms)
  usePageMeta(c.meta)

  return (
    <>
      <PageHero image="customer-service" imageAlt={c.hero.imageAlt} eyebrow={c.hero.eyebrow} title={c.hero.title} lead={c.hero.lead} crumbs={[{ label: c.hero.crumb }]} illustrative height="medium" />

      <section aria-labelledby="direct-title" className="bg-paper py-8 md:py-24">
        <div className="container-site">
        <div className="grid gap-px border border-navy/15 bg-navy/15 md:grid-cols-3">
          <h2 id="direct-title" className="sr-only">{c.hero.eyebrow}</h2>
          <div className="bg-paper p-5 md:p-10">
            <Phone aria-hidden className="size-6 text-blue-deep" strokeWidth={1.4} />
            <p className="eyebrow mt-4 text-blue-deep md:mt-6">{c.phone.label}</p>
            <a href={company.phone.href} dir="ltr" className="mt-3 block text-start font-[family-name:var(--font-display)] text-2xl text-navy hover:text-blue-deep md:text-3xl">{company.phone.intl}</a>
            <p className="mt-3 text-sm text-slate">{c.phone.note}</p>
            <Button to={company.phone.href} variant="primary" className="mt-6">{c.phone.cta}</Button>
          </div>
          <div className="bg-paper p-5 md:p-10">
            <p className="eyebrow text-blue-deep">{c.online.label}</p>
            <p className="mt-3 font-[family-name:var(--font-display)] text-2xl text-navy md:text-3xl">azaleaonline.com</p>
            <p className="mt-3 text-sm text-slate">{c.online.note}</p>
            <Button to={company.shopUrl} variant="outline" className="mt-6">{c.online.cta}</Button>
          </div>
          <div className="bg-mist p-5 md:p-10">
            <p className="eyebrow text-blue-deep">{c.pending.label}</p>
            <StatusLabel status="toConfirm" className="mt-4" />
            <p className="mt-4 text-sm text-slate">{c.pending.note}</p>
          </div>
        </div>
        </div>
      </section>

      <section aria-labelledby="rooms-title" className="section bg-white pt-8">
        <div className="container-site grid gap-6 lg:grid-cols-[0.8fr_1.4fr] lg:gap-12">
          <div>
            <SectionIntro id="rooms-title" eyebrow={c.showrooms.eyebrow} title={c.showrooms.title} lead={c.showrooms.hours} />
          </div>
          <ul className="border-t border-navy/15">
            {rooms.map((r) => (
              <li key={r.id}>
                <Reveal className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-navy/15 py-5 md:py-7">
                  <div className="flex items-start gap-4">
                    <MapPin aria-hidden className="mt-1.5 size-5 shrink-0 text-blue-deep" strokeWidth={1.4} />
                    <div>
                      <h3 className="text-h3 text-navy">{r.name}</h3>
                      <p className="mt-1 text-sm text-slate">
                        {r.area} · {r.region}
                        {r.flagship && <span className="ms-3 border border-gold-deep/40 bg-gold-soft px-2 py-0.5 text-[11px] font-semibold text-navy">{c.showrooms.flagship}</span>}
                      </p>
                    </div>
                  </div>
                  <Button to={r.mapsHref} variant="text" className="min-h-11 ms-9 md:ms-0">{c.showrooms.directions}</Button>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="message-title" className="section bg-mist">
        <div className="container-site grid gap-8 lg:grid-cols-[0.8fr_1.4fr] lg:gap-16">
          <div>
            <SectionIntro id="message-title" eyebrow={c.form.eyebrow} title={c.form.title} lead={c.form.lead} />
            <div className="mt-8 space-y-6 border-t border-navy/15 pt-6 md:mt-12 md:space-y-8 md:pt-8">
              {[
                { t: c.more.businessTitle, b: c.more.businessBody, cta: c.more.businessCta, to: '/business' },
                { t: c.more.careersTitle, b: c.more.careersBody, cta: c.more.careersCta, to: '/careers' },
              ].map((m) => (
                <div key={m.to}>
                  <p className="font-semibold text-navy">{m.t}</p>
                  <p className="mt-1 text-sm text-slate">{m.b}</p>
                  <Button to={m.to} variant="text" className="mt-2">{m.cta}</Button>
                </div>
              ))}
            </div>
          </div>
          <DemoForm kind="contact" submitLabel={c.form.submit}>
            <TextField label={c.form.name} name="name" required autoComplete="name" />
            <TextField label={c.form.email} name="email" type="email" required autoComplete="email" />
            <TextField label={c.form.phone} name="phone" type="tel" autoComplete="tel" />
            <SelectField label={c.form.topic} name="topic" required options={c.form.topics} placeholder={c.form.topicPlaceholder} />
            <SelectField label={c.form.showroom} name="showroom" options={rooms.map((r) => r.name)} placeholder={c.form.showroomPlaceholder} />
            <TextArea label={c.form.message} name="message" required />
            <ConsentField name="consent" label={c.form.consent} />
          </DemoForm>
        </div>
      </section>

      <section aria-labelledby="social-title" className="bg-paper py-12 md:py-28">
        <div className="container-site grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-end">
          <SectionIntro id="social-title" eyebrow={c.social.eyebrow} title={c.social.title} lead={c.social.lead} />
          <ul className="grid grid-cols-2 gap-px border border-navy/15 bg-navy/15">
            {company.social.map((s) => (
              <li key={s.id} className="bg-paper">
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-4 text-navy md:gap-4 md:p-5 hover:bg-white">
                  <SocialIcon id={s.id} className="size-6 shrink-0" />
                  <span>
                    <span className="block font-semibold">{s.label}</span>
                    <span dir="ltr" className="block text-start text-xs text-muted">{s.handle}</span>
                  </span>
                  <span className="sr-only">{t.opensInNewTab}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
