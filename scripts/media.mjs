// Ham görselleri (image-video/) siteye hazırlar: keser, AVIF/WebP üretir, EXIF/GPS siler.
// Kullanım: npm run media
// Yalnızca adı uyanlar (hızlı): npm run media -- vitrin
// Küçük kareler Real-ESRGAN ile 4 kat büyütülür ve image-video/net/ içinde saklanır. Program projede yoktur;
// yeni kare eklenince bir kez: REALESRGAN=<realesrgan-ncnn-vulkan.exe yolu> npm run media
// Gerçek fotoğraf gelince: ürün kimliğiyle image-video/urun/ içine koy (örn. soguk-baklava.jpg), komutu yeniden çalıştır.
import { execFile } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync } from 'node:fs'
import { mkdir, mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join, parse } from 'node:path'
import { fileURLToPath } from 'node:url'
import { promisify } from 'node:util'
import sharp from 'sharp'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const raw = join(root, 'image-video')
const images = join(root, 'public', 'images')
// Adında içerik özeti olan dosyalar: değişince adı da değişir, bu yüzden tarayıcı bir yıl saklayabilir (vercel.json)
const out = join(images, 'v')
const net = join(raw, 'net')
const WIDTHS = [320, 480, 800, 1200]
/** Küçük görünen görsellere ek dar boy */
const EXTRA = { logo: [160] }
/** CSS, açılış betiği ve paylaşım görselleri bu dosyaları adıyla çağırır: özetsiz kopyası da yazılır */
const FIXED = { logo: [480, 800] }

// Ürün panosu (P1, yapay zekâ üretimi, geçici): satırların y aralığı ve karelerin x aralıkları
const BOARD = 'Gemini_Generated_Image_ukigubukigubukig.jpg'
const columns = [[12, 375], [391, 748], [764, 1115], [1130, 1481], [1495, 1846], [1862, 2212], [2227, 2562], [2577, 2910], [2925, 3276]]
const rows = [
  {
    y: [4, 402],
    x: [[9, 407], [421, 816], [830, 1232], [1247, 1653], [1670, 2075], [2093, 2497], [2511, 2878], [2895, 3276]],
    ids: ['karisik-ekler', 'cikolatali-ekler', 'orman-meyveli-ekler', 'frambuazli-ekler', 'lotuslu-ekler', 'vanilyali-ekler', 'ibiza-tatli', 'aile-boyu-karisik-ekler'],
  },
  {
    y: [429, 822],
    x: columns,
    ids: ['antep-fistikli-cikolatali-pasta', 'antep-fistikli-frambuaz-muz-cikolatali-pasta', 'findik-cikolatali-pasta', 'profiterollu-cikolatali-pasta', 'cilek-muz-cikolata', 'orman-meyveli-cikolatali-pasta', 'beyaz-inci-pasta', 'frambuaz-muz-vanilyali-pasta', 'kus-yuvasi'],
  },
  {
    y: [853, 1225],
    x: columns,
    // 2. karede "tuzlu" yazıyor ama görselde tatlı çeşitler var: kullanılmaz
    ids: ['karisik-kuru-pasta', null, 'tatli-kuru-pasta', 'un-kurabiyesi', 'soguk-baklava', 'karamelli-trilece', 'frambuazli-trilece', 'kazandibi', 'guvec-sutlac'],
  },
]

/** name → { width, height, widths, v }: Picture bileşeni buradan okur. v: bütün çıktıların özeti, dosya adında. */
const only = process.argv[2] ?? ''
const manifest = only ? JSON.parse(await readFile(join(root, 'src', 'data', 'media.json'), 'utf8')) : {}

/** Boy sırasıyla avif ve webp baytlarının özeti. sharp aynı girdiden aynı baytı üretir, yani görsel değişmedikçe ad değişmez. */
function versionOf(files) {
  const hash = createHash('sha256')
  for (const { avif, webp } of files) hash.update(avif).update(webp)
  return hash.digest('hex').slice(0, 8)
}

async function write(name, image) {
  const { data, info } = await image.toBuffer({ resolveWithObject: true })
  // Küçük kaynak büyütülmez: kendi genişliği en büyük seçenek olur.
  const widths = [...new Set([...(EXTRA[name] ?? []), ...WIDTHS.filter((w) => w < info.width), Math.min(info.width, WIDTHS.at(-1))])].sort((a, b) => a - b)
  const files = await Promise.all(
    widths.map(async (w) => {
      const resized = sharp(data).resize(w)
      return { w, avif: await resized.clone().avif({ quality: 55 }).toBuffer(), webp: await resized.clone().webp({ quality: 64 }).toBuffer() }
    }),
  )
  const v = versionOf(files)
  await Promise.all(
    files.flatMap(({ w, avif, webp }) => [
      writeFile(join(out, `${name}-${v}-${w}.avif`), avif),
      writeFile(join(out, `${name}-${v}-${w}.webp`), webp),
      ...(FIXED[name]?.includes(w) ? [writeFile(join(images, `${name}-${w}.webp`), webp)] : []),
    ]),
  )
  const width = widths.at(-1)
  manifest[name] = { width, height: Math.round((info.height * width) / info.width), widths, v }
}

await mkdir(out, { recursive: true })
// Önceki çıktılar silinir ki ölçüsü değişen görselin eski dosyaları kalmasın.
await mkdir(out, { recursive: true })
for (const f of await readdir(out)) if (f.startsWith(only)) await rm(join(out, f))
const jobs = []
/** Büyütülecek küçük kareler: [ad, görsel] */
const small = []

// 1) Panodan kareler: yuvarlatılmış köşeler için 4 px içeriden
for (const { y, x, ids } of rows) {
  ids.forEach((id, i) => {
    if (!id) return
    const area = { left: x[i][0] + 4, top: y[0] + 4, width: x[i][1] - x[i][0] - 8, height: y[1] - y[0] - 8 }
    small.push([`urun-${id}`, () => sharp(join(raw, BOARD)).extract(area)])
  })
}

// Panoda karesi olmayan çeşitler: işletmenin sipariş listesinin ekran görüntüsünden (küçük, geçici)
const LISTING = [
  ['urun-cilekli-cikolata', '162823', 596, 445],
  ['urun-tuzlu-kuru-pasta', '162920', 583, 76],
  ['urun-soguk-kadayif', '162924', 44, 82],
]
for (const [name, shot, x, y] of LISTING) {
  // 4 px içeriden: yuvarlatılmış köşeler dışarıda kalsın
  const area = { left: x + 4, top: y + 4, width: 129, height: 129 }
  small.push([name, () => sharp(join(raw, `Ekran görüntüsü 2026-12-20 ${shot}.png`)).extract(area)])
}

// İşletme logosu: ekran görüntüsünden kesilir, beyaz zemin saydam olur, iki renk tek tona çekilir. Alttaki "Pasta - Baklava - Börek" satırı alınmaz.
const LOGO = { file: 'WhatsApp Image 2026-12-20 at 18.12.42.jpeg', left: 100, top: 302, width: 950, height: 502, red: [216, 35, 42], green: [0, 154, 75] }
async function logo() {
  const { file, red, green, ...area } = LOGO
  const { data, info } = await sharp(join(raw, file)).extract(area).removeAlpha().raw().toBuffer({ resolveWithObject: true })
  const ink = Buffer.alloc(info.width * info.height * 4)
  for (let i = 0, o = 0; i < data.length; i += 3, o += 4) {
    const [r, g, b] = data.subarray(i, i + 3)
    if (Math.max(r, g, b) - Math.min(r, g, b) < 30) continue // beyaz zemin ve gri lekeler
    const isRed = r > g
    ink.set(isRed ? red : green, o)
    ink[o + 3] = Math.min(255, Math.round(isRed ? ((255 - g) / (255 - red[1])) * 255 : 255 - r))
  }
  return sharp(ink, { raw: { width: info.width, height: info.height, channels: 4 } })
}
const logoImage = await logo()
jobs.push(['logo', () => logoImage])

// 2) Gerçek köşe cephe fotoğrafı (D2)
jobs.push(['dis-cephe-kose', () => sharp(join(raw, 'çavuşoğlu3.webp')).rotate()])

// Usta fotoğrafı (Hikâyemiz): üstteki eğik tabela kadraj dışında kalır
jobs.push(['usta', () => sharp(join(raw, 'usta.jpg')).rotate().extract({ left: 0, top: 392, width: 900, height: 1200 })])

// 3) Videolardan alınan gerçek kareler (npm run video üretir)
const stills = join(raw, 'kare')
for (const file of existsSync(stills) ? await readdir(stills) : []) {
  // kare-*: Instagram bölümünün küçük kareleri, büyütülür
  ;(file.startsWith('kare-') ? small : jobs).push([parse(file).name, () => sharp(join(stills, file))])
}

// Baklava kartı: tezgâh karesinin dolu tepsileri (yarısı boş tepsi dışarıda kalır)
small.push(['baklava-kategori', () => sharp(join(stills, 'baklava-tepsileri.png')).extract({ left: 110, top: 60, width: 304, height: 380 })])

// Net kopyası olmayan küçük kareleri büyüt; program yoksa küçük hali kullanılır
await mkdir(net, { recursive: true })
const missing = small.filter(([name]) => !existsSync(join(net, `${name}.png`)))
if (missing.length && process.env.REALESRGAN) {
  const tmp = await mkdtemp(join(tmpdir(), 'net-'))
  await Promise.all(missing.map(([name, image]) => image().removeAlpha().png().toFile(join(tmp, `${name}.png`))))
  await promisify(execFile)(process.env.REALESRGAN, ['-i', tmp, '-o', net, '-n', 'realesrgan-x4plus', '-s', '4', '-f', 'png'], { maxBuffer: 1e8 })
  await rm(tmp, { recursive: true, force: true })
} else if (missing.length) console.warn(`Net kopyası olmayan ${missing.length} kare küçük kaldı (REALESRGAN yolu verilmedi): ${missing.map(([name]) => name).join(', ')}`)
for (const [name, image] of small) {
  const sharpCopy = join(net, `${name}.png`)
  jobs.push([name, existsSync(sharpCopy) ? () => sharp(sharpCopy) : image])
}

// Dönen vitrinin zemini kesilmiş ürünleri (npm run vitrin üretir)
const cutouts = join(raw, 'vitrin')
for (const file of existsSync(cutouts) ? await readdir(cutouts) : []) jobs.push([parse(file).name, () => sharp(join(cutouts, file))])

// 4) Gerçek ürün fotoğrafları: ürünün geçici karesinin yerine geçer. 600 px'ten küçük dosya panodaki kareden iyi değildir, atlanır.
const { products } = JSON.parse(await readFile(join(root, 'src', 'data', 'products.json'), 'utf8'))
const real = join(raw, 'urun')
const skipped = []
for (const file of existsSync(real) ? await readdir(real) : []) {
  const id = parse(file).name.replace(/^urun-/, '')
  const { width = 0, height = 0 } = await sharp(join(real, file)).metadata()
  if (!products.some((p) => p.id === id) || Math.min(width, height) < 600) {
    skipped.push(file)
    continue
  }
  const name = `urun-${id}`
  const job = [name, () => sharp(join(real, file)).rotate().resize(1200, 1500, { fit: 'cover', withoutEnlargement: true })]
  const i = jobs.findIndex(([n]) => n === name)
  if (i >= 0) jobs[i] = job
  else jobs.push(job)
}
if (skipped.length) console.warn(`urun/ içinde atlanan ${skipped.length} dosya (600 px'ten küçük veya adı ürün kimliği değil): ${skipped.join(', ')}`)

const todo = jobs.filter(([name]) => name.startsWith(only))
await Promise.all(todo.map(([name, image]) => write(name, image().toColourspace('srgb').png())))
const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)))
await writeFile(join(root, 'src', 'data', 'media.json'), JSON.stringify(sorted, null, 2) + '\n')
console.log(`${todo.length} görsel işlendi`)
