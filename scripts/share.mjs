// Paylaşım görselleri (public/og/*.jpg, 1200×630) ve simge seti. Chrome yalnızca bunu çizmek için kullanılır, projeye kurulu değildir.
// Kullanım: npm run share (Chrome başka yerdeyse CHROME=<yol>)
import { execFile } from 'node:child_process'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { promisify } from 'node:util'
import sharp from 'sharp'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const pub = join(root, 'public')
const chrome = process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const data = async (name) => JSON.parse(await readFile(join(root, 'src', 'data', name), 'utf8'))
const embed = async (file, type) => `data:${type};base64,${(await readFile(join(pub, file))).toString('base64')}`

const [business, categories, { products }, media] = await Promise.all(['business.json', 'categories.json', 'products.json', 'media.json'].map(data))
const font = (f) => embed(`fonts/${f}`, 'font/woff2')
const [serif, serifExt, sans, sansExt, logo, pattern] = await Promise.all([
  font('fraunces-latin-opsz-normal.woff2'), font('fraunces-latin-ext-opsz-normal.woff2'),
  font('instrument-sans-latin-wght-normal.woff2'), font('instrument-sans-latin-ext-wght-normal.woff2'),
  embed('images/logo-800.webp', 'image/webp'), embed('images/dilim-desen.svg', 'image/svg+xml'),
])
const tokens = await readFile(join(root, 'src', 'styles', 'tokens.css'), 'utf8')
const color = (name) => {
  const m = tokens.match(new RegExp(`--${name}:\\s*(#[0-9A-Fa-f]{6})`))
  if (!m) throw new Error(`Renk yok: ${name}`)
  return m[1]
}
const text = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')

const cards = [
  { name: 'ana', title: 'Halkalı’nın tatlı durağı.', image: 'dis-cephe-kose' },
  ...categories.filter((c) => products.some((p) => p.category === c.slug)).map((c) => ({ name: c.slug, title: c.name, image: c.image })),
]
const tmp = await mkdtemp(join(tmpdir(), 'paylasim-'))
await mkdir(join(pub, 'og'), { recursive: true })

await Promise.all(
  cards.map(async ({ name, title, image }) => {
    const photo = await embed(`images/v/${image}-${media[image].v}-${media[image].width}.webp`, 'image/webp')
    const html = `<!doctype html><meta charset="utf-8"><style>
      @font-face{font-family:S;src:url(${serifExt});font-weight:100 900}@font-face{font-family:S;src:url(${serif});font-weight:100 900;unicode-range:U+0000-00FF,U+2000-206F}
      @font-face{font-family:B;src:url(${sansExt});font-weight:100 900}@font-face{font-family:B;src:url(${sans});font-weight:100 900;unicode-range:U+0000-00FF,U+2000-206F}
      *{box-sizing:border-box;margin:0}body{width:1200px;height:630px;overflow:hidden;background:${color('granit-900')};color:${color('mermer-100')};font:30px/1.4 B}
      i{position:absolute;inset:0;background:${color('altin-500')};opacity:.15;mask:url(${pattern}) center/64px 80px}
      main{position:relative;display:flex;align-items:center;justify-content:space-between;height:630px;padding:0 80px}
      h1{font:500 ${title.length > 18 ? 76 : 92}px/1.08 S;color:${color('altin-300')};max-width:600px}p{margin-top:28px}
      header{display:flex;align-items:center;gap:20px;margin-bottom:36px}header img{display:block;width:250px;padding:14px 20px;border-radius:20px;background:#fff;box-sizing:content-box}
      .k{width:384px;height:512px;object-fit:cover;border-radius:50% 50% 20px 20px/37.5% 37.5% 20px 20px;border:3px solid ${color('altin-500')}}
    b{position:absolute;inset:auto 0 0;height:18px;background:linear-gradient(${color('kirmizi-600')} 0 6px,#fff 6px 12px,${color('yesil-500')} 12px)}
    </style><i></i><b></b><main><div><header><img src="${logo}"></header><h1>${text(title)}</h1><p>Halkalı, ${text(business.address.district)}</p></div><img class="k" src="${photo}"></main>`
    const page = join(tmp, `${name}.html`)
    const shot = join(tmp, `${name}.png`)
    await writeFile(page, html)
    await promisify(execFile)(chrome, ['--headless=new', `--user-data-dir=${join(tmp, name)}`, '--no-first-run', '--hide-scrollbars', '--force-device-scale-factor=1', '--window-size=1200,630', '--virtual-time-budget=2000', `--screenshot=${shot}`, pathToFileURL(page).href])
    const info = await sharp(shot).extract({ left: 0, top: 0, width: 1200, height: 630 }).jpeg({ quality: 82, mozjpeg: true }).toFile(join(pub, 'og', `${name}.jpg`))
    console.log(`og/${name}.jpg ${(info.size / 1024).toFixed(0)} KB`)
  }),
)
await rm(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })

// Simgeler: telefon ana ekranında logonun tamamı; tarayıcı sekmesinde logodaki Ç, kırmızı halka içinde
const full = await readFile(join(pub, 'images', 'logo-800.webp'))
const solid = async (size, share = 0.92) =>
  sharp({ create: { width: size, height: size, channels: 3, background: '#fff' } })
    .composite([{ input: await sharp(full).resize(Math.round(size * share)).png().toBuffer() }])
    .png()
await Promise.all([
  ...[192, 512].map(async (s) => (await solid(s)).toFile(join(pub, `icon-${s}.png`))),
  // Android simgeyi daireye kırpar: logo güvenli alanda kalsın diye küçülür
  (await solid(512, 0.72)).toFile(join(pub, 'icon-maskable-512.png')),
  (await solid(180)).toFile(join(pub, 'apple-touch-icon.png')),
])
const k = media.logo.width >= 800 ? 800 / 950 : 1
const letter = await sharp(full).extract({ left: Math.round(552 * k), top: Math.round(8 * k), width: Math.round(76 * k), height: Math.round(90 * k) }).resize({ height: 116 }).png().toBuffer()
const ring = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="192" height="192"><circle cx="96" cy="96" r="87" fill="#fff" stroke="${color('kirmizi-600')}" stroke-width="16"/></svg>`)
const tab = await sharp(ring).composite([{ input: letter }]).png().toBuffer()

// favicon.ico: içinde tek 48 px PNG
const png = await sharp(tab).resize(48).png().toBuffer()
const head = Buffer.alloc(22)
head.writeUInt16LE(1, 2)
head.writeUInt16LE(1, 4)
head.set([48, 48], 6)
head.writeUInt16LE(1, 10)
head.writeUInt16LE(32, 12)
head.writeUInt32LE(png.length, 14)
head.writeUInt32LE(22, 18)
await writeFile(join(pub, 'favicon.ico'), Buffer.concat([head, png]))
await writeFile(
  join(pub, 'site.webmanifest'),
  `${JSON.stringify({ name: business.name, short_name: 'Çavuşoğulları', lang: 'tr', id: '/', start_url: '/', scope: '/', display: 'standalone', categories: ['food', 'shopping'], background_color: color('kutu-50'), theme_color: color('kutu-50'), icons: [192, 512].map((s) => ({ src: `/icon-${s}.png`, sizes: `${s}x${s}`, type: 'image/png' })).concat({ src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }), shortcuts: [['Lezzetlerimiz', '/lezzetlerimiz'], ['İletişim ve konum', '/iletisim']].map(([name, url]) => ({ name, url, icons: [{ src: '/icon-192.png', sizes: '192x192' }] })) }, null, 2)}\n`,
)
