// Static server mimicking GitHub Pages: serves dist/ under a base path, 404.html for unknown URLs.
import http from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { resolve, join, extname, normalize } from 'node:path'

const BASE = '/azalea-corporate-concept/'
const PORT = Number(process.argv[2] || 4173)
const DIST = resolve('dist')
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json', '.woff2': 'font/woff2', '.woff': 'font/woff', '.txt': 'text/plain', '.xml': 'application/xml', '.ico': 'image/x-icon' }

async function send(res, file, status) {
  const body = await readFile(file)
  res.writeHead(status, { 'content-type': TYPES[extname(file)] || 'application/octet-stream' })
  res.end(body)
}

http.createServer(async (req, res) => {
  try {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname)
    if (p === BASE.slice(0, -1)) { res.writeHead(301, { location: BASE }); return res.end() }
    if (p.startsWith(BASE)) {
      let rel = normalize(p.slice(BASE.length)).replace(/^(\.\.[\\/])+/, '')
      let file = join(DIST, rel)
      let s = await stat(file).catch(() => null)
      if (s?.isDirectory()) { file = join(file, 'index.html'); s = await stat(file).catch(() => null) }
      if (s?.isFile()) return await send(res, file, 200)
    }
    await send(res, join(DIST, '404.html'), 404)
  } catch (e) {
    res.writeHead(500); res.end(String(e))
  }
}).listen(PORT, () => console.log(`serving dist at http://localhost:${PORT}${BASE}`))
