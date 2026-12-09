import { useState, type CSSProperties } from 'react'
import manifest from '@/content/image-manifest.json'
import { asset } from '@/lib/paths'
import { cn } from '@/lib/cn'

type Entry = { w: number; h: number; widths: number[]; blur: string }
const images = manifest as Record<string, Entry>

export type ImgProps = {
  /** Master filename without extension, e.g. "hero-home" (see IMAGE-ASSETS.md). */
  name: string
  alt: string
  /** `sizes` attribute — describe the rendered width so the browser picks the right variant. */
  sizes?: string
  /** Above-the-fold images: eager + high fetch priority (only the LCP image should use this). */
  priority?: boolean
  /** Fill the positioned parent (object-cover) instead of using intrinsic aspect ratio. */
  fill?: boolean
  className?: string
  imgClassName?: string
  /** object-position, e.g. "70% 50%" — keep the subject in frame on narrow screens. */
  position?: string
  style?: CSSProperties
}

/**
 * Responsive, layout-stable image. Serves pre-generated WebP variants (scripts/images.mjs),
 * paints a blurred preview instantly, and fades the full image in once decoded.
 * Missing assets render a quiet branded placeholder instead of a broken image.
 */
export function Img({ name, alt, sizes = '100vw', priority, fill, className, imgClassName, position, style }: ImgProps) {
  const entry = images[name]
  const [loaded, setLoaded] = useState(false)

  if (!entry) {
    return (
      <div
        role={alt ? 'img' : undefined}
        aria-label={alt || undefined}
        className={cn(
          'relative overflow-hidden bg-[linear-gradient(135deg,var(--color-sand),var(--color-mist)_60%,var(--color-blue-soft))]',
          fill ? 'absolute inset-0' : 'aspect-[4/3]',
          className,
        )}
        style={style}
      >
        <span className="absolute inset-x-0 bottom-3 text-center text-[10px] tracking-widest text-muted uppercase">
          {name}
        </span>
      </div>
    )
  }

  const srcSet = entry.widths.map((w) => `${asset(`images/r/${name}-${w}.webp`)} ${w}w`).join(', ')
  const fallback = asset(`images/r/${name}-${entry.widths[Math.min(2, entry.widths.length - 1)]}.webp`)

  return (
    <div
      className={cn('overflow-hidden', fill ? 'absolute inset-0' : 'relative', className)}
      style={{
        ...(fill ? {} : { aspectRatio: `${entry.w} / ${entry.h}` }),
        backgroundImage: loaded ? undefined : `url("${entry.blur}")`,
        backgroundSize: 'cover',
        backgroundPosition: position ?? 'center',
        ...style,
      }}
    >
      <img
        src={fallback}
        srcSet={srcSet}
        sizes={sizes}
        width={entry.w}
        height={entry.h}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        onLoad={() => setLoaded(true)}
        ref={(el) => {
          if (el?.complete && el.naturalWidth > 0 && !loaded) setLoaded(true)
        }}
        className={cn(
          'h-full w-full object-cover transition-opacity duration-700 ease-out',
          loaded || priority ? 'opacity-100' : 'opacity-0',
          imgClassName,
        )}
        style={{ objectPosition: position }}
      />
    </div>
  )
}

export function hasImage(name: string) {
  return Boolean(images[name])
}
