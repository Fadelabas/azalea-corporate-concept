#!/usr/bin/env node
/**
 * Responsive image pipeline.
 *
 * Input : master images in public/images/<name>.(webp|jpg|jpeg|png|avif) — the files Codex delivers.
 * Output: public/images/r/<name>-<width>.webp  (responsive variants, never wider than the master)
 *         src/content/image-manifest.json      ({ name: { w, h, widths, blur } })
 *
 * The manifest gives every <Img> intrinsic dimensions (no layout shift) and a ~24px blurred
 * preview. Variants are skipped when they are newer than their master, so re-runs are cheap.
 * Run: npm run images   (also runs automatically before dev and build)
 */
import sharp from 'sharp'
import { readdirSync, mkdirSync, existsSync, statSync, writeFileSync } from 'node:fs'
import { resolve, dirname, parse } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const SRC = resolve(ROOT, 'public/images')
const OUT = resolve(SRC, 'r')
const MANIFEST = resolve(ROOT, 'src/content/image-manifest.json')
const WIDTHS = [480, 828, 1280, 1920, 2400]
const QUALITY = 74

mkdirSync(OUT, { recursive: true })

const masters = existsSync(SRC)
  ? readdirSync(SRC).filter((f) => /\.(webp|jpe?g|png|avif)$/i.test(f) && !f.startsWith('og-'))
  : []

const manifest = {}
let generated = 0

for (const file of masters.sort()) {
  const { name } = parse(file)
  const input = resolve(SRC, file)
  const mtime = statSync(input).mtimeMs
  const img = sharp(input)
  const { width = 0, height = 0 } = await img.metadata()
  const widths = WIDTHS.filter((w) => w < width * 0.98)
  widths.push(Math.min(width, 2400))
  const unique = [...new Set(widths)].sort((a, b) => a - b)

  for (const w of unique) {
    const out = resolve(OUT, `${name}-${w}.webp`)
    if (existsSync(out) && statSync(out).mtimeMs > mtime) continue
    await sharp(input).resize({ width: w, withoutEnlargement: true }).webp({ quality: QUALITY, effort: 5 }).toFile(out)
    generated++
  }

  const blurBuf = await sharp(input).resize({ width: 24 }).blur(1.2).webp({ quality: 40 }).toBuffer()
  manifest[name] = {
    w: width,
    h: height,
    widths: unique,
    blur: `data:image/webp;base64,${blurBuf.toString('base64')}`,
  }
}

writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + '\n')
console.log(`[images] ${masters.length} masters, ${generated} variants written → src/content/image-manifest.json`)
