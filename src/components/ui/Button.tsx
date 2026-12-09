import { Link } from 'react-router'
import { ArrowUpRight, ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { isExternal } from '@/lib/paths'
import { useContent } from '@/lib/i18n'
import { ui } from '@/content/ui'

type Variant = 'primary' | 'gold' | 'light' | 'outline' | 'outline-light' | 'text' | 'text-light'
type Size = 'md' | 'lg'

const base =
  'group relative inline-flex items-center justify-center gap-3 font-semibold tracking-wide max-w-full text-center whitespace-normal sm:whitespace-nowrap transition-[background-color,color,border-color,box-shadow] duration-300 ease-out select-none'

const variants: Record<Variant, string> = {
  primary: 'bg-navy text-white hover:bg-blue-deep',
  gold: 'bg-gold text-navy hover:bg-white',
  light: 'bg-white text-navy hover:bg-gold',
  outline: 'border border-navy/25 text-navy hover:border-navy hover:bg-navy hover:text-white',
  'outline-light': 'border border-white/40 text-white hover:border-white hover:bg-white hover:text-navy',
  text: 'text-navy px-0! py-0! h-auto!',
  'text-light': 'text-white px-0! py-0! h-auto!',
}

const sizes: Record<Size, string> = {
  md: 'h-12 px-6 text-[0.8125rem]',
  lg: 'h-14 px-8 text-sm',
}

type Props = {
  to: string
  children: ReactNode
  variant?: Variant
  size?: Size
  className?: string
  /** Show the trailing arrow (default true). External links get the ↗ arrow. */
  arrow?: boolean
  ariaLabel?: string
}

/** Link styled as a button. Internal routes use the router; http(s) links open in a new tab. */
export function Button({ to, children, variant = 'primary', size = 'md', className, arrow = true, ariaLabel }: Props) {
  const t = useContent(ui)
  const external = isExternal(to)
  const newTab = /^https?:/.test(to)
  const isText = variant === 'text' || variant === 'text-light'
  const Icon = newTab ? ArrowUpRight : ArrowRight

  const inner = (
    <>
      <span className={cn(isText && 'link-underline pb-1')}>{children}</span>
      {arrow && (
        <Icon
          aria-hidden
          strokeWidth={1.6}
          className={cn(
            'size-4 shrink-0 transition-transform duration-500 ease-[var(--ease-out-expo)]',
            newTab ? 'group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5' : 'flip-rtl group-hover:translate-x-1 rtl:group-hover:-translate-x-1',
          )}
        />
      )}
      {newTab && <span className="sr-only"> {t.opensInNewTab}</span>}
    </>
  )

  const cls = cn(base, sizes[size], variants[variant], className)

  if (external) {
    return (
      <a href={to} className={cls} aria-label={ariaLabel} {...(newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {inner}
      </a>
    )
  }
  return (
    <Link to={to} className={cls} aria-label={ariaLabel}>
      {inner}
    </Link>
  )
}
