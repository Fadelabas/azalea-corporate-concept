import { cn } from '@/lib/cn'

/**
 * Concept wordmark: an angular gold "A" monogram over a spaced AZALEA wordmark, drawn after the
 * brand's existing identity. Replace with the official vector logo once usage is approved.
 */
export function Logo({ tone = 'dark', className, compact = false }: { tone?: 'dark' | 'light'; className?: string; compact?: boolean }) {
  const word = tone === 'light' ? 'text-white' : 'text-blue'
  return (
    <span dir="ltr" className={cn('inline-flex items-center gap-2.5 md:gap-3', className)}>
      <svg viewBox="0 0 48 44" aria-hidden className="h-7 w-auto shrink-0 md:h-9">
        <path d="M24 2 L46 40 L39 40 L24 14 L9 40 L2 40 Z" fill="var(--color-gold)" />
        <path d="M17 28 L33 36 L36 31 L22 25 Z" fill="var(--color-gold)" opacity="0.85" />
      </svg>
      {!compact && (
        <span aria-hidden className={cn('font-sans text-[0.9375rem] leading-none font-medium tracking-[0.3em] md:text-lg md:tracking-[0.32em]', word)}>
          AZ<span className="font-bold">A</span>LEA
        </span>
      )}
      <span className="sr-only">AZALEA</span>
    </span>
  )
}
