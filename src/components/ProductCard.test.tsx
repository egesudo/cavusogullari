import { renderToString } from 'react-dom/server'
import { expect, it } from 'vitest'
import { products } from '../data'
import ProductCard from './ProductCard'

const html = (available: boolean) => renderToString(<ProductCard product={{ ...products[0], available }} compact />)

it('satıştaki ürün fiyat ve sepet düğmesi gösterir', () => {
  expect(html(true)).toContain('1.450 ₺')
  expect(html(true)).toContain('Sepete ekle')
})

it('tükenen ürün fiyat yerine WhatsApp’tan sor gösterir', () => {
  expect(html(false)).toContain('Şu an tükendi')
  expect(html(false)).toContain('WhatsApp’tan sor')
  expect(html(false)).not.toMatch(/₺|Sepete ekle|<input/)
})
