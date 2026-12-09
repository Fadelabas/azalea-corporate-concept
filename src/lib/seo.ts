import { useEffect } from 'react'
import { useI18n } from './i18n'
import { asset } from './paths'

type Meta = { title: string; description: string; image?: string }

const SITE = { en: 'AZALEA — Website Concept', ar: 'أزاليا — تصميم موقع مقترح' }

function setMeta(attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.content = value
}

/**
 * Page metadata. Indexing stays disabled (robots meta in index.html + robots.txt) because this
 * is an unofficial concept; flip those two places after AZALEA approves the site.
 */
export function usePageMeta({ title, description, image }: Meta) {
  const { lang } = useI18n()
  useEffect(() => {
    const full = `${title} · ${SITE[lang]}`
    document.title = full
    setMeta('name', 'description', description)
    setMeta('property', 'og:title', full)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:locale', lang === 'ar' ? 'ar_LB' : 'en_US')
    setMeta('property', 'og:image', new URL(asset(image ?? 'og-image.jpg'), window.location.origin).href)
    setMeta('name', 'twitter:card', 'summary_large_image')
  }, [title, description, image, lang])
}
