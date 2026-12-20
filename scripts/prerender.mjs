// Derleme sonrası her sayfayı HTML olarak dist/ içine yazar, robots.txt ve sitemap.xml üretir.
// /hakkimizda → dist/hakkimizda.html (Cloudflare Pages ve Netlify uzantısız sunar), /404 → dist/404.html
// Alan adı: business.json → siteUrl. Denemek için: SITE_URL=https://ornek.com npm run build
// Alan adı yokken Vercel'in geçici adresi yalnızca paylaşım önizlemesinde kullanılır, sayfalar noindex kalır.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const server = join(root, 'dist-server')

const fill = (html, marker, value) => {
  if (!html.includes(marker)) throw new Error(`index.html içinde ${marker} bulunamadı`)
  return html.replace(marker, () => value)
}

const { build, siteUrl } = await import(pathToFileURL(join(server, 'entry-server.js')).href)
const template = await readFile(join(dist, 'index.html'), 'utf8')
const { SITE_URL, VERCEL_PROJECT_PRODUCTION_URL } = process.env
const domain = SITE_URL || siteUrl
const base = domain ?? (VERCEL_PROJECT_PRODUCTION_URL && `https://${VERCEL_PROJECT_PRODUCTION_URL}`)
if (base && !/^https:\/\/[a-z0-9.-]+$/.test(base)) throw new Error(`Geçersiz alan adı: ${base} (https://alanadi.com biçiminde, sonunda / olmadan)`)
const { pages, files } = build(base, Boolean(domain))

for (const { path, head, body } of pages) {
  if (!body) throw new Error(`Boş sayfa üretildi: ${path}`)
  const html = fill(fill(template, '<!--app-head-->', head), '<!--app-html-->', body)
  const file = join(dist, path === '/' ? 'index.html' : `${path}.html`)
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, html)
  console.log(`prerender ${path}`)
}
for (const [name, text] of Object.entries(files)) await writeFile(join(dist, name), text)
if (!domain) console.warn('UYARI: Alan adı yok (business.json → siteUrl). Sayfalar noindex, sitemap ve canonical yazılmadı.')

await rm(server, { recursive: true })
