import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { Reveal, RevealText } from './Reveal'

/** Small uppercase label with a gold tick — the house section marker. */
export function Eyebrow({ children, tone = 'dark', className }: { children: ReactNode; tone?: 'dark' | 'light'; className?: string }) {
  return (
    <p className={cn('eyebrow flex items-center gap-3', tone === 'light' ? 'text-white/80' : 'text-blue-deep', className)}>
      <span aria-hidden className="h-px w-8 bg-gold" />
      {children}
    </p>
  )
}

/**
 * Standard section opener: eyebrow, display heading (word reveal) and optional lead.
 * Use `\n` in `title` to force editorial line breaks.
 */
export function SectionIntro({
  eyebrow,
  title,
  lead,
  tone = 'dark',
  align = 'start',
  as = 'h2',
  className,
  children,
  id,
}: {
  id?: string
  eyebrow?: string
  title: string
  lead?: ReactNode
  tone?: 'dark' | 'light'
  align?: 'start' | 'center'
  as?: 'h1' | 'h2' | 'h3'
  className?: string
  children?: ReactNode
}) {
  return (
    <div className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center [&_.eyebrow]:justify-center', className)}>
      {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
      <RevealText
        id={id}
        as={as}
        text={title}
        className={cn('mt-6 text-h2', tone === 'light' ? 'text-white' : 'text-navy')}
      />
      {lead && (
        <Reveal delay={0.15}>
          <div className={cn('mt-6 text-lead', tone === 'light' ? 'text-white/75' : 'text-slate', align === 'center' && 'mx-auto')}>
            {lead}
          </div>
        </Reveal>
      )}
      {children}
    </div>
  )
}

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('container-site', className)}>{children}</div>
}
