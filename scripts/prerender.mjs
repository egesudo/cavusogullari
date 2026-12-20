// Derleme sonrası her sayfayı HTML olarak dist/ içine yazar.
// /hakkimizda → dist/hakkimizda.html (Cloudflare Pages ve Netlify uzantısız sunar), /404 → dist/404.html
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const server = join(root, 'dist-server')

const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const fill = (html, marker, value) => {
  if (!html.includes(marker)) throw new Error(`index.html içinde ${marker} bulunamadı`)
  return html.replace(marker, () => value)
}

const { routes, render } = await import(pathToFileURL(join(server, 'entry-server.js')).href)
const template = await readFile(join(dist, 'index.html'), 'utf8')

for (const { path, title, description } of routes) {
  const body = render(path)
  if (!body) throw new Error(`Boş sayfa üretildi: ${path}`)
  let html = fill(template, '<!--app-title-->', escape(title))
  html = fill(html, '__ACIKLAMA__', escape(description))
  html = fill(html, '<!--app-html-->', body)
  const file = join(dist, path === '/' ? 'index.html' : `${path}.html`)
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, html)
  console.log(`prerender ${path}`)
}

await rm(server, { recursive: true })
