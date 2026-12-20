import { describe, expect, it } from 'vitest'
import { products } from '../data'
import { formatGrams, formatPrice, priceFor } from './pricing'

const pricing = (id: string) => products.find((p) => p.id === id)!.pricing

describe('priceFor', () => {
  it.each([
    ['tuzlu-kuru-pasta', 750, 1500],
    ['karamelli-trilece', 340, 680],
    ['soguk-baklava', 1050, 2100],
    ['karisik-ekler', 800, 1600],
    ['ibiza-tatli', 900, 1800],
  ])('%s: 500 g = %i ₺, 1 kg = %i ₺', (id, half, kilo) => {
    expect(priceFor(pricing(id), { grams: 500, qty: 1 })).toBe(half)
    expect(priceFor(pricing(id), { grams: 1000, qty: 1 })).toBe(kilo)
  })

  it.each([
    ['4–6 kişilik', 1450],
    ['7–8 kişilik', 1800],
    ['10–12 kişilik', 2000],
  ])('yaş pasta %s = %i ₺', (size, price) => {
    expect(priceFor(pricing('beyaz-inci-pasta'), { size, qty: 1 })).toBe(price)
  })

  it('adetle çarpar, gramaj seçilmezse 500 g kabul eder', () => {
    expect(priceFor(pricing('karisik-ekler'), { qty: 3 })).toBe(2400)
    expect(priceFor({ type: 'adet', price: 60 }, { qty: 4 })).toBe(240)
  })

  it('en yakın 1 ₺ değerine yuvarlar', () => {
    expect(priceFor({ type: 'gram', refGrams: 500, refPrice: 333, grams: [250] }, { grams: 250, qty: 2 })).toBe(334)
  })

  it('geçersiz boy, gramaj ve adette hata fırlatır', () => {
    expect(() => priceFor(pricing('beyaz-inci-pasta'), { size: '20 kişilik', qty: 1 })).toThrow('Geçersiz boy')
    expect(() => priceFor(pricing('beyaz-inci-pasta'), { qty: 1 })).toThrow('Geçersiz boy')
    expect(() => priceFor(pricing('karisik-ekler'), { grams: 1, qty: 1 })).toThrow('Geçersiz gramaj')
    for (const qty of [0, -1, 1.5, NaN]) {
      expect(() => priceFor(pricing('karisik-ekler'), { qty })).toThrow('Geçersiz adet')
    }
  })
})

it('Türkçe biçimle yazar', () => {
  expect(formatPrice(750)).toBe('750 ₺')
  expect(formatPrice(1050)).toBe('1.050 ₺')
  expect(formatGrams(500)).toBe('500 g')
  expect(formatGrams(1000)).toBe('1 kg')
  expect(formatGrams(1500)).toBe('1,5 kg')
})
