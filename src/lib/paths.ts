/** Base-aware URL for files in /public (works under the GitHub Pages sub-path). */
export function asset(path: string): string {
  const base = import.meta.env.BASE_URL
  return `${base}${path.replace(/^\//, '')}`
}

export const SHOP_URL = 'https://azaleaonline.com/'

/** Google Maps search link for a place name (no API key, no tracking parameters). */
export function mapsSearch(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
}

export function isExternal(href: string): boolean {
  return /^(https?:|mailto:|tel:)/.test(href)
}
