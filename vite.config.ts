import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { resolve, dirname } from 'node:path'

const ROOT = dirname(fileURLToPath(import.meta.url))

/** GitHub Pages project path. Override with VITE_BASE=/ for a root-domain deploy. */
const PAGES_BASE = process.env.VITE_BASE ?? '/azalea-corporate-concept/'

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
      for (const route of routes) {
        const dir = resolve(dist, route)
        mkdirSync(dir, { recursive: true })
        writeFileSync(resolve(dir, 'index.html'), inner)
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
