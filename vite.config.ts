import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { resolve, dirname } from 'node:path'

const ROOT = dirname(fileURLToPath(import.meta.url))

/** GitHub Pages project path. Override with VITE_BASE=/ for a root-domain deploy. */
const PAGES_BASE = process.env.VITE_BASE ?? '/azalea-corporate-concept/'

/** Photographic hero of each route (must match the page's <PageHero image>), preloaded in its HTML entry. */
const ROUTE_HEROES: Record<string, string> = {
  about: 'hero-about',
  'about/our-story': 'hero-story',
  'about/vision-mission-values': 'experience',
  showrooms: 'hero-showrooms',
  collections: 'hero-collections',
  services: 'delivery-service',
  business: 'business-partnerships',
  careers: 'hero-careers',
  news: 'news-1',
  contact: 'customer-service',
}

const STATIC_ROUTES = [
  'about',
  'about/our-story',
  'about/vision-mission-values',
  'showrooms',
  'collections',
  'brands',
  'services',
  'business',
  'careers',
  'news',
  'contact',
  'privacy',
]

/** Reads `slug: '...'` declarations from a content file so dynamic routes get real HTML entry points. */
function slugsFrom(file: string): string[] {
  const src = readFileSync(resolve(ROOT, file), 'utf8')
  return [...src.matchAll(/\bslug:\s*'([a-z0-9-]+)'/g)].map((m) => m[1])
}

/**
 * GitHub Pages has no rewrite rules. After the build, copy index.html into one folder per
 * known route (so direct visits and refreshes return 200) and to 404.html (so any other
 * URL still boots the app, which renders the custom 404 page).
 */
function staticRouteEntries(): Plugin {
  return {
    name: 'azalea-static-route-entries',
    apply: 'build',
    closeBundle() {
      const dist = resolve(ROOT, 'dist')
      const indexFile = resolve(dist, 'index.html')
      if (!existsSync(indexFile)) return
      const html = readFileSync(indexFile, 'utf8')
      // The homepage hero preload only helps "/"; other entries drop it so they don't fetch an unused image.
      const inner = html.replace(/\s*<!-- home-hero-preload:start[\s\S]*?home-hero-preload:end -->/, '')
      const routes = [
        ...STATIC_ROUTES,
        ...slugsFrom('src/content/collections.ts').map((s) => `collections/${s}`),
        ...slugsFrom('src/content/careers.ts').map((s) => `careers/${s}`),
      ]
      const manifest = JSON.parse(readFileSync(resolve(ROOT, 'src/content/image-manifest.json'), 'utf8')) as Record<string, { widths: number[] }>
      const base = PAGES_BASE.endsWith('/') ? PAGES_BASE : `${PAGES_BASE}/`
      const preload = (name: string) => {
        const entry = manifest[name]
        if (!entry) return ''
        const set = entry.widths.map((w) => `${base}images/r/${name}-${w}.webp ${w}w`).join(', ')
        return `<link rel="preload" as="image" type="image/webp" fetchpriority="high" imagesrcset="${set}" imagesizes="100vw" />`
      }
      for (const route of routes) {
        const dir = resolve(dist, route)
        mkdirSync(dir, { recursive: true })
        // Collection detail heroes use the collection's own image, named after its slug.
        const hero = ROUTE_HEROES[route] ?? (route.startsWith('collections/') ? route.slice('collections/'.length) : '')
        const tag = hero ? preload(hero) : ''
        writeFileSync(resolve(dir, 'index.html'), tag ? inner.replace('</title>', `</title>\n    ${tag}`) : inner)
      }
      writeFileSync(resolve(dist, '404.html'), inner)
      writeFileSync(resolve(dist, '.nojekyll'), '')
      console.log(`\n[static-routes] wrote ${routes.length} route entries + 404.html`)
    },
  }
}

export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? PAGES_BASE : '/',
  plugins: [react(), tailwindcss(), staticRouteEntries()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  build: {
    target: 'es2022',
    cssCodeSplit: true,
    reportCompressedSize: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/motion') || id.includes('node_modules/framer-motion')) return 'motion'
          if (id.includes('node_modules/react-router')) return 'router'
          if (id.includes('node_modules/react')) return 'react'
        },
      },
    },
  },
}))
