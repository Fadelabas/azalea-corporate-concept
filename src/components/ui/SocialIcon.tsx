/** Minimal monochrome social glyphs (lucide no longer ships brand icons). */
export function SocialIcon({ id, className }: { id: string; className?: string }) {
  const common = { className, 'aria-hidden': true, fill: 'currentColor', viewBox: '0 0 24 24' } as const
  switch (id) {
    case 'instagram':
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth={1.6}>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'facebook':
      return (
        <svg {...common}>
          <path d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3Z" />
        </svg>
      )
    case 'tiktok':
      return (
        <svg {...common}>
          <path d="M16.6 3c.3 2.1 1.6 3.6 3.7 3.8v2.8c-1.4.1-2.6-.3-3.7-1v5.9c0 3.4-2.4 5.5-5.4 5.5-3.1 0-5.3-2.4-5.3-5.3 0-3.3 2.9-5.6 6.2-5.1v2.9c-1.5-.4-3.2.5-3.2 2.2 0 1.3 1 2.4 2.4 2.4 1.5 0 2.4-1 2.4-2.6V3h2.9Z" />
        </svg>
      )
    case 'linkedin':
      return (
        <svg {...common}>
          <path d="M6.9 8.6H3.8V20h3.1V8.6ZM5.3 3.5a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6ZM20.2 13.4c0-3.1-1.7-4.9-4.3-4.9-1.4 0-2.4.7-2.9 1.5V8.6H10V20h3.1v-6c0-1.5.7-2.6 2-2.6s1.9 1 1.9 2.6v6h3.2v-6.6Z" />
        </svg>
      )
    default:
      return null
  }
}
