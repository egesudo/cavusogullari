import type { Pricing } from '../data/types'

export interface Selection {
  grams?: number
  size?: string
  qty: number
}

/** Seçimin KDV dahil toplamı (₺). Geçersiz seçimde sessizce 0 üretmez, hata fırlatır. */
export function priceFor(p: Pricing, sel: Selection): number {
  if (!Number.isInteger(sel.qty) || sel.qty < 1) throw new Error('Geçersiz adet')
  switch (p.type) {
    case 'gram': {
      const grams = sel.grams ?? p.refGrams
      if (!p.grams.includes(grams)) throw new Error('Geçersiz gramaj')
      return Math.round((p.refPrice * grams) / p.refGrams) * sel.qty
    }
    case 'adet':
      return p.price * sel.qty
    case 'boy': {
      const s = p.sizes.find((x) => x.label === sel.size)
      if (!s) throw new Error('Geçersiz boy')
      return s.price * sel.qty
    }
  }
}

const trNumber = new Intl.NumberFormat('tr-TR')

/** 1050 → "1.050 ₺" */
export const formatPrice = (amount: number) => `${trNumber.format(amount)} ₺`

/** 500 → "500 g", 1000 → "1 kg" */
export const formatGrams = (grams: number) =>
  grams >= 1000 ? `${trNumber.format(grams / 1000)} kg` : `${grams} g`
