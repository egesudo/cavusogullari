// Derleme sonrası her yolu HTML olarak dist/ içine yazar.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const server = join(root, 'dist-server')
const marker = '<!--app-html-->'

const { paths, render } = await import(pathToFileURL(join(server, 'entry-server.js')).href)
const template = await readFile(join(dist, 'index.html'), 'utf8')
if (!template.includes(marker)) throw new Error(`index.html içinde ${marker} bulunamadı`)

for (const path of paths) {
  const html = render(path)
  if (!html) throw new Error(`Boş sayfa üretildi: ${path}`)
  const file = join(dist, path, 'index.html')
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, template.replace(marker, () => html))
  console.log(`prerender ${path}`)
}

await rm(server, { recursive: true })
