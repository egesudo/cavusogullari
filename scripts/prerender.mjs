// Derleme sonrası her sayfayı HTML olarak dist/ içine yazar, robots.txt ve sitemap.xml üretir.
// /hakkimizda → dist/hakkimizda.html (Cloudflare Pages ve Netlify uzantısız sunar), /404 → dist/404.html
// Alan adı: business.json → siteUrl. Denemek için: SITE_URL=https://ornek.com npm run build
// Alan adı yokken geçici adres (business.json → tempUrl) yalnızca paylaşım önizlemesinde kullanılır, sayfalar noindex kalır.
import { createHash } from 'node:crypto'
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const server = join(root, 'dist-server')

const fill = (html, marker, value) => {
  if (!html.includes(marker)) throw new Error(`index.html içinde ${marker} bulunamadı`)
  return html.replace(marker, () => value)
}

const { build, business, siteUrl } = await import(pathToFileURL(join(server, 'entry-server.js')).href)
const template = await readFile(join(dist, 'index.html'), 'utf8')
const domain = process.env.SITE_URL || siteUrl
const base = domain ?? business.tempUrl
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
// Servis çalışanı: sayfalar, betik, stil ve fontlar internetsiz açılış için listelenir. İçerik değişince sürüm de değişir.
const list = async (dir, ext) => (await readdir(join(dist, dir))).filter((f) => ext.test(f)).map((f) => `/${dir}/${f}`)
const offline = [...(await list('assets', /\.(js|css)$/)), ...(await list('fonts', /\.woff2$/)), '/acilis.js']
const offlinePages = pages.map((p) => p.path).filter((p) => p !== '/404')
const version = createHash('sha256').update(JSON.stringify([offline, pages, await readFile(join(dist, 'acilis.js'), 'utf8')])).digest('hex').slice(0, 12)
const worker = await readFile(join(root, 'scripts', 'sw.js'), 'utf8')
const values = { __SURUM__: version, __SAYFALAR__: offlinePages, __DOSYALAR__: offline }
await writeFile(join(dist, 'sw.js'), worker.replace(/^\/\* global.*\n/m, '').replace(/__(SURUM|SAYFALAR|DOSYALAR)__/g, (m) => JSON.stringify(values[m])))

if (!domain) console.warn('UYARI: Alan adı yok (business.json → siteUrl). Sayfalar noindex, sitemap ve canonical yazılmadı.')

await rm(server, { recursive: true })
