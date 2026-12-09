import { useId, useState, type FormEvent, type ReactNode } from 'react'
import { ShieldCheck, Info } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'
import { useContent } from '@/lib/i18n'
import { ui } from '@/content/ui'
import { cn } from '@/lib/cn'
import { submitInquiry, type InquiryKind } from '@/services/inquiries'

/**
 * Demonstration form shell. Validates with native constraints, then calls the inquiry service,
 * which in this frontend-only build returns `{ mode: 'demo' }` without sending anything.
 * The result panel states plainly that nothing was sent — it never fakes a real submission.
 */
export function DemoForm({ kind, children, submitLabel, className }: { kind: InquiryKind; children: ReactNode; submitLabel: string; className?: string }) {
  const t = useContent(ui)
  const [state, setState] = useState<'idle' | 'busy' | 'demo'>('idle')
  const noticeId = useId()

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    if (!form.checkValidity()) {
      form.reportValidity()
      return
    }
    setState('busy')
    // FormData is built only to show the integration point; the demo service discards it.
    await submitInquiry(kind, new FormData(form))
    setState('demo')
  }

  return (
    <form onSubmit={onSubmit} noValidate={false} aria-describedby={noticeId} className={cn('relative', className)}>
      <div id={noticeId} className="mb-10 flex gap-4 border-s-2 border-gold bg-gold-soft/60 px-5 py-4 text-sm text-navy">
        <ShieldCheck aria-hidden className="mt-0.5 size-5 shrink-0 text-gold-deep" strokeWidth={1.6} />
        <p>
          <strong className="font-semibold">{t.formDemoTitle}.</strong> {t.formDemoBody}
        </p>
      </div>

      <div className="grid gap-x-8 gap-y-7 md:grid-cols-2">{children}</div>

      <div className="mt-10 flex flex-wrap items-center gap-6">
        <button
          type="submit"
          disabled={state === 'busy'}
          className="group inline-flex h-14 items-center gap-3 bg-navy px-8 text-sm font-semibold tracking-wide text-white transition-colors duration-300 hover:bg-blue-deep disabled:opacity-60"
        >
          {submitLabel}
        </button>
      </div>

      <div aria-live="polite" className="mt-6 min-h-[1px]">
        <AnimatePresence>
          {state === 'demo' && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex gap-3 border border-blue/30 bg-blue-soft px-5 py-4 text-sm text-navy"
              role="status"
            >
              <Info aria-hidden className="mt-0.5 size-5 shrink-0 text-blue-deep" strokeWidth={1.6} />
              <p>{t.formDemoResult}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </form>
  )
}

type FieldBase = { label: string; name: string; required?: boolean; hint?: string; full?: boolean; autoComplete?: string }

function FieldShell({ label, required, hint, full, id, children }: FieldBase & { id: string; children: ReactNode }) {
  const t = useContent(ui)
  return (
    <div className={cn('flex flex-col gap-2', full && 'md:col-span-2')}>
      <label htmlFor={id} className="flex items-baseline justify-between gap-4 text-xs font-semibold tracking-wide text-navy uppercase rtl:tracking-normal rtl:text-sm">
        <span>{label}</span>
        <span className="text-[11px] font-normal tracking-normal text-muted normal-case">{required ? t.required : t.optional}</span>
      </label>
      {children}
      {hint && (
        <p id={`${id}-hint`} className="text-xs text-muted">
          {hint}
        </p>
      )}
    </div>
  )
}

const inputCls =
  'w-full border-0 border-b border-navy/20 bg-transparent px-0 py-3 text-base text-ink placeholder:text-muted/70 transition-colors focus:border-blue focus:outline-none focus-visible:outline-none focus:ring-0 user-invalid:border-red-600'

export function TextField({ type = 'text', placeholder, ...p }: FieldBase & { type?: string; placeholder?: string }) {
  const id = useId()
  return (
    <FieldShell {...p} id={id}>
      <input
        id={id}
        name={p.name}
        type={type}
        required={p.required}
        placeholder={placeholder}
        autoComplete={p.autoComplete ?? 'off'}
        aria-describedby={p.hint ? `${id}-hint` : undefined}
        className={inputCls}
      />
    </FieldShell>
  )
}

export function TextArea({ placeholder, rows = 5, ...p }: FieldBase & { placeholder?: string; rows?: number }) {
  const id = useId()
  return (
    <FieldShell {...p} id={id} full>
      <textarea
        id={id}
        name={p.name}
        rows={rows}
        required={p.required}
        placeholder={placeholder}
        aria-describedby={p.hint ? `${id}-hint` : undefined}
        className={cn(inputCls, 'resize-y')}
      />
    </FieldShell>
  )
}

export function SelectField({ options, placeholder, ...p }: FieldBase & { options: string[]; placeholder: string }) {
  const id = useId()
  return (
    <FieldShell {...p} id={id}>
      <select id={id} name={p.name} required={p.required} defaultValue="" className={cn(inputCls, 'cursor-pointer appearance-none bg-[length:12px] bg-[position:right_2px_center] bg-no-repeat rtl:bg-[position:left_2px_center]')} style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%2314233d' stroke-width='1.4'/%3E%3C/svg%3E\")" }}>
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </FieldShell>
  )
}

export function ConsentField({ label, name }: { label: string; name: string }) {
  const id = useId()
  return (
    <div className="flex items-start gap-3 md:col-span-2">
      <input id={id} name={name} type="checkbox" required className="mt-1 size-4 shrink-0 accent-[var(--color-blue)]" />
      <label htmlFor={id} className="text-sm text-slate">
        {label}
      </label>
    </div>
  )
}
