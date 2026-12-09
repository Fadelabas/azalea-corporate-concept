import { Info, FlaskConical, Image as ImageIcon, CircleDashed } from 'lucide-react'
import { useContent } from '@/lib/i18n'
import { ui } from '@/content/ui'
import { cn } from '@/lib/cn'

export type Status = 'proposed' | 'demo' | 'illustrative' | 'toConfirm'

const icons = { proposed: Info, demo: FlaskConical, illustrative: ImageIcon, toConfirm: CircleDashed }

/**
 * Transparency label for content that is not verified company fact.
 * `tone="dark"` for use on photography / navy backgrounds.
 * `detailed` also prints the one-line explanation next to the label.
 */
export function StatusLabel({
  status,
  tone = 'light',
  detailed = false,
  className,
}: {
  status: Status
  tone?: 'light' | 'dark'
  detailed?: boolean
  className?: string
}) {
  const t = useContent(ui)
  const Icon = icons[status]
  const label = t[status]
  const hint = status === 'toConfirm' ? undefined : t[`${status}Hint` as const]

  return (
    <span className={cn('inline-flex max-w-full items-start gap-2 text-[11px] leading-snug', className)}>
      <span
        title={hint}
        className={cn(
          'inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 font-semibold tracking-wide uppercase rtl:tracking-normal',
          tone === 'dark'
            ? 'border-white/30 bg-navy-950/45 text-white backdrop-blur-sm'
            : 'border-gold-deep/40 bg-gold-soft text-navy',
        )}
      >
        <Icon aria-hidden className="size-3" strokeWidth={2} />
        {label}
      </span>
      {detailed && hint && <span className={cn('pt-1', tone === 'dark' ? 'text-white/75' : 'text-slate')}>{hint}</span>}
    </span>
  )
}
