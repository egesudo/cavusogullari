import { expect, it } from 'vitest'
import css from './tokens.css?raw'

const color = (name: string) => {
  if (name === 'beyaz') return '#FFFFFF'
  const hex = css.match(new RegExp(`--${name}:\\s*(#[0-9A-Fa-f]{6})`))?.[1]
  if (!hex) throw new Error(`Renk yok: ${name}`)
  return hex
}
const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(color(a)), luminance(color(b))].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

it.each([
  // [metin, zemin, en düşük oran]
  ['granit-900', 'kutu-50', 4.5],
  ['granit-900', 'mermer-100', 4.5],
  ['granit-900', 'beyaz', 4.5],
  ['kirmizi-600', 'kutu-50', 4.5],
  ['kirmizi-600', 'mermer-100', 4.5],
  ['kirmizi-600', 'beyaz', 4.5],
  ['beyaz', 'kirmizi-900', 4.5],
  ['beyaz', 'granit-900', 4.5],
  ['beyaz', 'wa-700', 4.5],
  ['beyaz', 'yesil-700', 4.5],
  ['yesil-700', 'kutu-50', 4.5],
  ['yesil-700', 'mermer-100', 4.5],
  ['mermer-100', 'granit-900', 4.5],
  ['altin-300', 'granit-900', 4.5],
  ['altin-300', 'kirmizi-600', 3], // dönen vitrin: yalnızca büyük yazı
  ['altin-500', 'granit-900', 4.5],
  // Odak halkası, kenarlık ve büyük öğeler
  ['karamel-500', 'kutu-50', 3],
  ['karamel-500', 'mermer-100', 3],
  ['karamel-500', 'beyaz', 3],
  ['karamel-500', 'granit-900', 3],
  ['granit-700', 'beyaz', 3],
])('%s / %s kontrastı en az %s', (text, background, min) => {
  expect(contrast(text, background)).toBeGreaterThanOrEqual(min)
})

// Renk, yazı boyu, harf aralığı ve katman tokendan gelir (tokens.css). Footer çizimleri (Treats.tsx) resimdir, muaf.
const sources = import.meta.glob(['/src/**/*.{ts,tsx,css}', '!/src/**/*.test.*', '!/src/styles/tokens.css', '!/src/components/Treats.tsx'], { query: '?raw', import: 'default', eager: true }) as Record<string, string>
it.each([
  ['ham renk', /#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(/],
  ['elle yazılmış yazı boyu', /\btext-\[(?:\d|clamp|calc|min|max)/],
  ['elle yazılmış harf aralığı', /\btracking-\[/],
  ['ham katman sırası', /\bz-(?:[2-9]\d|\d{3,})\b|z-index:\s*(?:[2-9]\d|\d{3,})/],
])('%s yalnızca tokens.css içinde', (_, pattern) => {
  expect(Object.entries(sources).filter(([, code]) => pattern.test(code)).map(([file]) => file)).toEqual([])
})
