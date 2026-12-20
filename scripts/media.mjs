// Ham görselleri (image-video/) siteye hazırlar: keser, AVIF/WebP üretir, EXIF/GPS siler.
// Kullanım: npm run media
// Gerçek fotoğraf gelince: aynı adla image-video/urun/ içine koy (örn. urun-ekler-01.jpg), komutu yeniden çalıştır.
import { existsSync } from 'node:fs'
import { mkdir, readdir, rm, writeFile } from 'node:fs/promises'
import { dirname, join, parse } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const raw = join(root, 'image-video')
const out = join(root, 'public', 'images')
const WIDTHS = [480, 800, 1200]

// Ürün panosu (P1, yapay zekâ üretimi, geçici): satırların y aralığı ve karelerin x aralıkları
const BOARD = 'Gemini_Generated_Image_ukigubukigubukig.jpg'
const columns = [[12, 375], [391, 748], [764, 1115], [1130, 1481], [1495, 1846], [1862, 2212], [2227, 2562], [2577, 2910], [2925, 3276]]
const numbered = (name, n) => Array.from({ length: n }, (_, i) => `${name}-${String(i + 1).padStart(2, '0')}`)
const rows = [
  {
    y: [4, 402],
    x: [[9, 407], [421, 816], [830, 1232], [1247, 1653], [1670, 2075], [2093, 2497], [2511, 2878], [2895, 3276]],
    names: numbered('urun-ekler', 8),
  },
  { y: [429, 822], x: columns, names: numbered('urun-yas-pasta', 9) },
  {
    y: [853, 1225],
    x: columns,
    names: [...numbered('urun-kuru-pasta', 4), 'urun-soguk-lezzetler-01', ...numbered('urun-sutlu-tatlilar', 4)],
  },
]

/** name → { width, height, widths }: Picture bileşeni buradan okur. */
const manifest = {}

async function write(name, image) {
  const { data, info } = await image.toBuffer({ resolveWithObject: true })
  // Küçük kaynak büyütülmez: kendi genişliği en büyük seçenek olur.
  const widths = [...new Set([...WIDTHS.filter((w) => w < info.width), Math.min(info.width, WIDTHS.at(-1))])]
  await Promise.all(
    widths.flatMap((w) => {
      const resized = sharp(data).resize(w)
      return [
        resized.clone().avif({ quality: 55 }).toFile(join(out, `${name}-${w}.avif`)),
        resized.clone().webp({ quality: 64 }).toFile(join(out, `${name}-${w}.webp`)),
      ]
    }),
  )
  const width = widths.at(-1)
  manifest[name] = { width, height: Math.round((info.height * width) / info.width), widths }
}

await mkdir(out, { recursive: true })
// Önceki çıktılar silinir ki ölçüsü değişen görselin eski dosyaları kalmasın.
for (const f of await readdir(out)) if (/^(urun|dis-cephe|baklava|dukkan).*-\d+\.(avif|webp)$/.test(f)) await rm(join(out, f))
const jobs = []

// 1) Panodan 4:5 kareler
for (const { y, x, names } of rows) {
  const height = y[1] - y[0]
  const width = Math.round(height * 0.8)
  names.forEach((name, i) => {
    const left = Math.round((x[i][0] + x[i][1] - width) / 2)
    jobs.push([name, () => sharp(join(raw, BOARD)).extract({ left, top: y[0], width, height })])
  })
}

// Panoda karesi olmayan çeşitler: işletmenin sipariş listesinin ekran görüntüsünden (küçük, geçici)
const LISTING = [
  ['urun-cilekli-cikolata', '162823', 596, 445],
  ['urun-karisik-kuru-pasta', '162920', 26, 76],
  ['urun-tuzlu-kuru-pasta', '162920', 583, 76],
  ['urun-soguk-kadayif', '162924', 44, 82],
]
for (const [name, shot, x, y] of LISTING) {
  // 4 px içeriden: yuvarlatılmış köşeler dışarıda kalsın
  const area = { left: x + 4, top: y + 4, width: 129, height: 129 }
  jobs.push([name, () => sharp(join(raw, `Ekran görüntüsü 2026-12-20 ${shot}.png`)).extract(area)])
}

// 2) Gerçek köşe cephe fotoğrafı (D2)
jobs.push(['dis-cephe-kose', () => sharp(join(raw, 'çavuşoğlu3.webp')).rotate()])

// 3) Videolardan alınan gerçek kareler (npm run video üretir)
const stills = join(raw, 'kare')
for (const file of existsSync(stills) ? await readdir(stills) : []) {
  jobs.push([parse(file).name, () => sharp(join(stills, file))])
}

// 4) Gerçek ürün fotoğrafları: aynı adlı geçici karenin yerine geçer
const real = join(raw, 'urun')
for (const file of existsSync(real) ? await readdir(real) : []) {
  const { name } = parse(file)
  if (!name.startsWith('urun-')) {
    console.warn(`Atlandı (ad urun-… ile başlamalı): ${file}`)
    continue
  }
  const job = [name, () => sharp(join(real, file)).rotate().resize(1200, 1500, { fit: 'cover', withoutEnlargement: true })]
  const i = jobs.findIndex(([n]) => n === name)
  if (i >= 0) jobs[i] = job
  else jobs.push(job)
}

await Promise.all(jobs.map(([name, image]) => write(name, image().toColourspace('srgb').png())))
const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)))
await writeFile(join(root, 'src', 'data', 'media.json'), JSON.stringify(sorted, null, 2) + '\n')
console.log(`${jobs.length} görsel işlendi`)
