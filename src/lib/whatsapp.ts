import { business } from '../data'
import type { Product } from '../data/types'
import { formatGrams, formatPrice, priceFor, type Selection } from './pricing'

export const LIMITS = { items: 20, note: 200, inscription: 60, name: 60 } as const

export interface OrderItem {
  product: Product
  selection: Selection
  /** Yalnızca yaş pasta: üzerine yazı */
  inscription?: string
}

/** Teslim seçenekleri: mesajda yazan karşılığı. Paket servis bölgesi ve ücreti siteden hesaplanmaz. */
export const DELIVERY = { 'gel-al': 'Gel-al', paket: 'Paket servis (bölge ve ücreti yazar mısınız?)' } as const
export type Delivery = keyof typeof DELIVERY

export interface Order {
  items: OrderItem[]
  /** Boşsa gel-al */
  delivery?: Delivery
  /** "2026-12-24" */
  date?: string
  /** "15:00" */
  time?: string
  name?: string
  note?: string
}

/** Kontrol, yön değiştirme ve bozuk karakterleri temizler, tek satıra indirir, uzunluğu sınırlar. */
export const cleanInput = (text: string, max: number) =>
  [
    ...text
      .replace(/[\p{Cs}\u202A-\u202E\u2066-\u2069]/gu, '')
      .replace(/[\p{Cc}\s]+/gu, ' ')
      .trim(),
  ]
    .slice(0, max)
    .join('')
    .trim()

export const buildWaLink = (phone: string, text: string) => {
  if (!/^\d{10,15}$/.test(phone)) throw new Error('Geçersiz WhatsApp numarası')
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
}

function optionLabel({ product, selection }: OrderItem) {
  switch (product.pricing.type) {
    case 'gram':
      return `${formatGrams(selection.grams ?? product.pricing.refGrams)} x ${selection.qty}`
    case 'boy':
      return `${selection.size} x ${selection.qty}`
    case 'adet':
      return `${selection.qty} adet`
  }
}

export const orderTotal = (items: OrderItem[]) =>
  items.reduce((sum, i) => sum + priceFor(i.product.pricing, i.selection), 0)

export function buildOrderMessage({ items, delivery = 'gel-al', date, time, name, note }: Order): string {
  if (items.length === 0) throw new Error('Sepet boş')
  if (items.length > LIMITS.items) throw new Error(`Sepette en fazla ${LIMITS.items} kalem olabilir`)

  const lines = [`Merhaba ${business.name}, siteden sipariş vermek istiyorum.`, '', 'Ürünler:']
  items.forEach((item, i) => {
    const price = formatPrice(priceFor(item.product.pricing, item.selection))
    lines.push(`${i + 1}) ${item.product.name}, ${optionLabel(item)}, ${price}`)
    const inscription = cleanInput(item.inscription ?? '', LIMITS.inscription)
    if (inscription) lines.push(`   Üzerine yazı: ${inscription}`)
  })

  lines.push('', `Tahmini toplam: ${formatPrice(orderTotal(items))} (KDV dahil)`, `Teslim şekli: ${DELIVERY[delivery]}`)

  // Tarayıcı girdileri: date "YYYY-MM-DD", time "HH:MM"
  const day = /^\d{4}-\d{2}-\d{2}$/.test(date ?? '') ? date!.split('-').reverse().join('.') : ''
  const hour = /^\d{2}:\d{2}$/.test(time ?? '') ? time! : ''
  const when = [day, hour].filter(Boolean).join(', ')
  if (when) lines.push(`Tarih / saat: ${when}`)

  const cleanName = cleanInput(name ?? '', LIMITS.name)
  if (cleanName) lines.push(`Ad soyad: ${cleanName}`)
  const cleanNote = cleanInput(note ?? '', LIMITS.note)
  if (cleanNote) lines.push(`Not: ${cleanNote}`)

  return lines.join('\n')
}

export interface CakeRequest {
  occasion: string
  guests: string
  /** Örnek alınan pastanın adı */
  cake?: string
  /** "2026-12-24" */
  date?: string
  inscription?: string
  note?: string
}

/** Özel gün pastası isteği: sipariş değil, soru. Fiyat yazmaz. */
export function buildCakeMessage({ occasion, guests, cake, date, inscription, note }: CakeRequest): string {
  const day = /^\d{4}-\d{2}-\d{2}$/.test(date ?? '') ? date!.split('-').reverse().join('.') : ''
  const rows = [
    ['Gün', occasion],
    ['Kaç kişilik', guests.replace(' kişilik', '')],
    ['Örnek pasta', cake],
    ['Teslim günü', day],
    ['Üzerine yazı', cleanInput(inscription ?? '', LIMITS.inscription)],
    ['Not', cleanInput(note ?? '', LIMITS.note)],
  ]
  return [
    `Merhaba ${business.name}, özel gün pastası için bilgi almak istiyorum.`,
    '',
    ...rows.flatMap(([label, value]) => (value ? `${label}: ${value}` : [])),
    '',
    'Fiyatı ne olur, kaç gün önceden haber vermeliyim?',
  ].join('\n')
}
export const buildCakeLink = (request: CakeRequest) => buildWaLink(business.whatsapp, buildCakeMessage(request))

/** Numara yalnızca business.json'dan gelir. */
export const buildOrderLink = (order: Order) => buildWaLink(business.whatsapp, buildOrderMessage(order))

/** Sepetsiz kısa yol: genel sipariş ya da bir konu hakkında soru. */
export const buildAskLink = (topic?: string) =>
  buildWaLink(
    business.whatsapp,
    topic
      ? `Merhaba ${business.name}, ${topic} hakkında bilgi almak istiyorum.`
      : `Merhaba ${business.name}, siteden sipariş vermek istiyorum.`,
  )
