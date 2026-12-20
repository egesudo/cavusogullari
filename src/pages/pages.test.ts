import { expect, it } from 'vitest'
import { pageFor, pages } from '.'

it('her sayfanın adresi, başlığı ve açıklaması benzersiz ve sınır içinde', () => {
  for (const key of ['path', 'title', 'description'] as const) {
    expect(new Set(pages.map((p) => p[key])).size, key).toBe(pages.length)
  }
  for (const p of pages) {
    expect(p.title.length, p.title).toBeLessThanOrEqual(60)
    expect(p.description.length, p.path).toBeLessThanOrEqual(155)
  }
})

it('bilinmeyen adres 404 sayfasına düşer, sondaki eğik çizgi önemsizdir', () => {
  expect(pageFor('/yok').path).toBe('/404')
  expect(pageFor('/iletisim/').path).toBe('/iletisim')
  expect(pageFor('/').path).toBe('/')
})
