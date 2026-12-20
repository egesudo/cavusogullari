// Dönen vitrinin (components/Showcase.tsx) ürünleri: arka planı kesilir, tabağa veya standa konur, image-video/vitrin/ içine yazılır.
// Kullanım: npm run vitrin && npm run media
// Yeni fotoğrafta: koyu veya renkli ürün açık zeminde kendiliğinden kesilir; beyaz kutu gibi ürünlere "outline" çizilir (1000 px genişliğe göre).
import { mkdir } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const raw = join(dirname(fileURLToPath(import.meta.url)), '..', 'image-video')
const out = join(raw, 'vitrin')

/** base: plate (porselen tabak), stand (orta pasta), yoksa ürün kendi kabında durur */
const items = [
  { id: 'cilek-muz-cikolata', base: 'stand' },
  { id: 'soguk-baklava', base: 'plate' },
  { id: 'frambuazli-trilece', base: 'plate', tolerance: 42 },
  { id: 'karamelli-trilece', base: 'plate', tolerance: 42 },
  { id: 'guvec-sutlac' },
  { id: 'tatli-kuru-pasta', base: 'plate', round: true, outline: '152,400 165,355 215,305 275,270 340,262 382,278 396,320 390,348 455,346 470,305 510,270 580,257 650,262 702,285 729,330 729,385 702,428 742,450 777,490 799,550 796,610 772,655 802,682 826,740 820,800 780,840 700,855 620,850 555,822 537,800 470,840 400,857 340,850 290,825 264,785 272,748 200,772 120,768 65,745 30,700 22,650 45,600 90,555 150,537 215,533 262,540 284,515 262,470 258,440 278,416 240,420 190,426 155,418' },
  { id: 'karisik-ekler', outline: '227,338 779,333 806,352 850,652 832,714 183,716 163,655' },
  { id: 'ibiza-tatli', outline: '189,363 827,363 846,388 938,768 905,836 166,836 122,758' },
  { id: 'kazandibi', outline: '6,470 22,445 60,426 470,271 520,267 570,276 610,302 938,522 973,560 983,595 968,625 911,660 895,738 860,769 430,984 382,996 332,979 291,938 60,658 36,600 6,540 1,500' },
]

const SIZE = 1000
const svg = (w, h, body) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${body}</svg>`)

/** Kenardan başlayan renksiz ve açık alan arka plandır; kalan en büyük parça üründür. */
function findProduct(data, W, H, tolerance) {
  const pale = (i) => {
    const [r, g, b] = data.subarray(i * 3, i * 3 + 3)
    const max = Math.max(r, g, b)
    return max - Math.min(r, g, b) < tolerance && max > 95
  }
  const label = new Int32Array(W * H)
  const fill = (start, mark, test) => {
    const stack = [start]
    let count = 0
    label[start] = mark
    while (stack.length) {
      const i = stack.pop()
      const x = i % W
      count++
      for (const j of [x ? i - 1 : -1, x < W - 1 ? i + 1 : -1, i - W, i + W]) {
        if (j < 0 || j >= W * H || label[j] || !test(j)) continue
        label[j] = mark
        stack.push(j)
      }
    }
    return count
  }
  for (let i = 0; i < W * H; i++) {
    const edge = i < W || i >= W * (H - 1) || i % W === 0 || i % W === W - 1
    if (edge && !label[i] && pale(i)) fill(i, 1, pale)
  }
  let best = { count: 0 }
  for (let i = 0, mark = 2; i < W * H; i++) {
    if (label[i]) continue
    const count = fill(i, mark, () => true)
    if (count > best.count) best = { count, mark }
    mark++
  }
  return Buffer.from(Uint8Array.from(label, (l) => (l === best.mark ? 255 : 0)))
}

/** Elle çizilen kenar; round: köşeler yuvarlanır (Catmull-Rom) */
function pathOf(outline, round) {
  const p = outline.split(' ').map((xy) => xy.split(',').map(Number))
  if (!round) return `M${p.join('L')}Z`
  const at = (i) => p[(i + p.length) % p.length]
  const handle = (a, b, c, side) => [0, 1].map((k) => b[k] + (side * (c[k] - a[k])) / 6)
  return `M${p[0]}${p.map((b, i) => `C${handle(at(i - 1), b, at(i + 1), 1)} ${handle(b, at(i + 1), at(i + 2), -1)} ${at(i + 1)}`).join('')}Z`
}

async function cut({ id, outline, round, tolerance = 26 }) {
  const { data, info } = await sharp(join(raw, 'net', `urun-${id}.png`)).resize(SIZE).removeAlpha().raw().toBuffer({ resolveWithObject: true })
  const { width, height } = info
  const gray = { raw: { width, height, channels: 1 } }
  const mask = outline
    ? await sharp(svg(width, height, `<path fill="#fff" d="${pathOf(outline, round)}"/>`)).flatten({ background: '#000' }).extractChannel(0).raw().toBuffer()
    : findProduct(data, width, height, tolerance)
  // Kenar bir-iki piksel içeri alınır ki zeminin beyazı kalmasın
  const soft = await sharp(mask, gray).median(5).blur(outline ? 2.5 : 1.6).linear(1.9, -150).toColourspace('b-w').raw().toBuffer()
  const cutout = await sharp(data, { raw: { width, height, channels: 3 } }).joinChannel(soft, gray).png().toBuffer()
  return sharp(cutout).trim({ threshold: 1 }).png().toBuffer({ resolveWithObject: true })
}

/** Altına gölge ve kap: w ürünün genişliği, cy tabağın ortası */
const under = (base, W, H, w, cy) => {
  const cx = W / 2
  const shadow = (rx, ry, y, blur, opacity) => `<ellipse cx="${cx}" cy="${y}" rx="${rx}" ry="${ry}" fill="#2a0306" opacity="${opacity}" filter="url(#b${blur})"/>`
  const filters = [14, 34].map((b) => `<filter id="b${b}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${b}"/></filter>`).join('')
  const porcelain = `<linearGradient id="p" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#e6dccb"/></linearGradient><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#8a6420"/><stop offset=".3" stop-color="#f3dc98"/><stop offset=".6" stop-color="#c9a24a"/><stop offset="1" stop-color="#7a5416"/></linearGradient>`
  const defs = `<defs>${filters}${porcelain}</defs>`
  if (base === 'plate') {
    const rx = w * 0.68
    const ry = rx * 0.5
    return `${defs}${shadow(rx * 0.9, ry * 0.8, cy + ry * 0.55, 34, 0.55)}
      <ellipse cx="${cx}" cy="${cy + 16}" rx="${rx}" ry="${ry}" fill="#cbbfa9"/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#p)"/>
      <ellipse cx="${cx}" cy="${cy}" rx="${rx - 7}" ry="${ry - 5}" fill="none" stroke="url(#g)" stroke-width="7"/><ellipse cx="${cx}" cy="${cy + 4}" rx="${rx * 0.76}" ry="${ry * 0.74}" fill="#f7f1e6" stroke="#ddd2bf" stroke-width="3"/>
      ${shadow(w * 0.46, ry * 0.5, cy + ry * 0.22, 14, 0.4)}`
  }
  if (base === 'stand') {
    const rx = w * 0.6
    const ry = rx * 0.3
    const foot = cy + ry + 150
    return `${defs}${shadow(rx * 0.75, 46, foot + 26, 34, 0.6)}
      <ellipse cx="${cx}" cy="${foot}" rx="${rx * 0.5}" ry="${rx * 0.12}" fill="url(#g)"/><ellipse cx="${cx}" cy="${foot - 12}" rx="${rx * 0.46}" ry="${rx * 0.1}" fill="#f7ecd2"/>
      <path d="M${cx - 60} ${cy + ry - 20}C${cx - 30} ${cy + ry + 60} ${cx - 40} ${foot - 50} ${cx - 110} ${foot - 14}Q${cx} ${foot + 26} ${cx + 110} ${foot - 14}C${cx + 40} ${foot - 50} ${cx + 30} ${cy + ry + 60} ${cx + 60} ${cy + ry - 20}Z" fill="url(#g)"/>
      <ellipse cx="${cx}" cy="${cy + 26}" rx="${rx}" ry="${ry}" fill="url(#g)"/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#p)"/>
      <ellipse cx="${cx}" cy="${cy}" rx="${rx - 9}" ry="${ry - 5}" fill="none" stroke="url(#g)" stroke-width="6"/>${shadow(w * 0.5, ry * 0.72, cy + 12, 14, 0.5)}`
  }
  return `${defs}${shadow(w * 0.5, w * 0.1, cy, 34, 0.75)}`
}

await mkdir(out, { recursive: true })
await Promise.all(
  items.map(async (item) => {
    const { data, info } = await cut(item)
    const { width: w, height: h } = info
    const W = Math.round(w * (item.base ? 1.44 : 1.16))
    const top = 20
    // Kap ortası: tabakta ürünün tabanının ortası, standda pastanın alt kenarına yakın, kapsızda en alt
    const cy = top + h - Math.round(item.base === 'plate' ? w * 0.27 : item.base === 'stand' ? w * 0.17 : w * 0.07)
    const H = item.base === 'stand' ? Math.round(cy + w * 0.18 + 260) : Math.round(Math.max(top + h, cy + (item.base ? w * 0.36 : 0)) + (item.base ? 150 : 100))
    const file = join(out, `vitrin-${item.id}.png`)
    const image = await sharp(svg(W, H, under(item.base, W, H, w, cy))).composite([{ input: data, left: Math.round((W - w) / 2), top }]).png().toBuffer()
    await sharp(image).resize({ width: item.base === 'stand' ? 1000 : 640, withoutEnlargement: true }).toFile(file)
  }),
)
console.log(`${items.length} vitrin görseli hazır`)
