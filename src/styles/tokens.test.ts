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
  ['kakao-900', 'vanilya-50', 4.5],
  ['kakao-900', 'krema-100', 4.5],
  ['kakao-700', 'vanilya-50', 4.5],
  ['kakao-700', 'krema-100', 4.5],
  ['beyaz', 'kakao-700', 4.5],
  ['beyaz', 'kakao-900', 4.5],
  ['beyaz', 'wa-700', 4.5],
  ['beyaz', 'nar-600', 4.5],
  ['krema-100', 'kakao-900', 4.5],
  ['fistik-700', 'vanilya-50', 4.5],
  ['fistik-700', 'krema-100', 4.5],
  ['nar-600', 'vanilya-50', 4.5],
  ['altin-300', 'kakao-900', 4.5],
  ['altin-300', 'kakao-700', 4.5],
  ['altin-500', 'kakao-900', 4.5],
  // Odak halkası ve büyük öğeler
  ['karamel-500', 'vanilya-50', 3],
  ['karamel-500', 'beyaz', 3],
  ['karamel-500', 'kakao-900', 3],
])('%s / %s kontrastı en az %s', (text, background, min) => {
  expect(contrast(text, background)).toBeGreaterThanOrEqual(min)
})
