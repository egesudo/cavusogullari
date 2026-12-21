import { expect, it } from 'vitest'
import { business, categories, occasions, pricesUpdatedAt, products, productsIn, publishedCategories, reviews } from '.'
import media from './media.json'
import showcase from './showcase.json'

const unique = (xs: string[]) => new Set(xs).size === xs.length
const positive = (n: number) => Number.isInteger(n) && n > 0

it('ürünler modele uyar', () => {
  expect(unique(products.map((p) => p.id))).toBe(true)
  expect(unique(products.map((p) => p.slug))).toBe(true)
  for (const p of products) {
    expect(['yas-pasta', 'kuru-pasta', 'sutlu-tatlilar', 'tatlilar-ekler', 'baklava'], p.id).toContain(p.category)
    expect(p.slug).toMatch(/^[a-z0-9-]+$/)
    expect(p.name && p.group && p.image.alt, p.id).toBeTruthy()
    for (const a of p.allergens) expect(['sut', 'gluten', 'yumurta', 'findik', 'fistik', 'susam']).toContain(a)
    switch (p.pricing.type) {
      case 'gram':
        expect([p.pricing.refGrams, p.pricing.refPrice, ...p.pricing.grams].every(positive), p.id).toBe(true)
        expect(p.pricing.grams).toContain(p.pricing.refGrams)
        break
      case 'adet':
        expect(positive(p.pricing.price), p.id).toBe(true)
        break
      case 'boy':
        expect(p.pricing.sizes.length).toBeGreaterThan(0)
        expect(p.pricing.sizes.every((s) => positive(s.price)), p.id).toBe(true)
        expect(unique(p.pricing.sizes.map((s) => s.label))).toBe(true)
        break
      default:
        throw new Error(`${p.id}: bilinmeyen fiyat tipi`)
    }
  }
})

it('fiyat güncelleme tarihi geçerli', () => {
  expect(pricesUpdatedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/)
  expect(Date.parse(pricesUpdatedAt)).not.toBeNaN()
})

it('yorumlarda soyad kısaltılmış, puan 1–5', () => {
  expect(unique(reviews.map((r) => r.id))).toBe(true)
  for (const r of reviews) {
    expect(r.author).toMatch(/ \p{Lu}\.$/u)
    expect(r.rating >= 1 && r.rating <= 5 && r.text.length > 0).toBe(true)
  }
})

it('telefon alanları aynı numarayı gösterir', () => {
  expect(business.phone).toBe(`+${business.whatsapp}`)
  expect(`9${business.phoneDisplay.replace(/\D/g, '')}`).toBe(business.whatsapp)
})

it('kategoriler tam ve görselleri işlenmiş', () => {
  expect(categories.map((c) => c.slug)).toEqual(['yas-pasta', 'kuru-pasta', 'sutlu-tatlilar', 'tatlilar-ekler', 'baklava'])
  for (const c of categories) expect(Object.keys(media), c.slug).toContain(c.image)
})

it('ürün görsellerinin hepsi işlenmiş', () => {
  for (const p of products) expect(Object.keys(media), p.id).toContain(p.image.src)
})

it('fiyatı olmayan kategori yayınlanmaz', () => {
  for (const c of categories) expect(publishedCategories.includes(c)).toBe(productsIn(c.slug).length > 0)
})

it('dönen vitrinin ürünleri satışta ve kesilmiş görseli var', () => {
  const ids = [showcase.center, ...showcase.around]
  expect(unique(ids)).toBe(true)
  expect(showcase.around).toHaveLength(8) // index.css halkayı 8 yere böler
  for (const id of ids) {
    expect(products.find((p) => p.id === id)?.available, id).toBe(true)
    expect(Object.keys(media)).toContain(`vitrin-${id}`)
  }
})

it('her özel güne bir pasta süsü var', () => {
  expect(occasions.toppers).toHaveLength(occasions.occasions.length)
  expect(occasions.samples).toHaveLength(occasions.occasions.length)
})
