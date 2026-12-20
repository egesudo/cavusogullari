import { describe, expect, it } from 'vitest'
import { products } from '../data'
import { buildCakeMessage, buildOrderLink, buildOrderMessage, buildWaLink, cleanInput, type OrderItem } from './whatsapp'

const product = (id: string) => products.find((p) => p.id === id)!
const soguk: OrderItem = { product: product('soguk-baklava'), selection: { grams: 500, qty: 1 } }
const pasta: OrderItem = { product: product('beyaz-inci-pasta'), selection: { size: '7–8 kişilik', qty: 1 } }

describe('buildOrderMessage', () => {
  it('mimari.md §6 şablonunu üretir', () => {
    const message = buildOrderMessage({
      items: [soguk, { ...pasta, inscription: 'İyi ki doğdun Işıl' }],
      date: '2026-12-24',
      time: '15:00',
      name: 'Şule Çığır',
      note: 'Mum da olsun',
    })
    expect(message).toBe(
      [
        'Merhaba Çavuşoğulları Pastahanesi, siteden sipariş vermek istiyorum.',
        '',
        'Ürünler:',
        '1) Soğuk Baklava, 500 g x 1, 1.050 ₺',
        '2) Beyaz İnci Pasta, 7–8 kişilik x 1, 1.800 ₺',
        '   Üzerine yazı: İyi ki doğdun Işıl',
        '',
        'Tahmini toplam: 2.850 ₺ (KDV dahil)',
        'Teslim şekli: Gel-al',
        'Tarih / saat: 24.12.2026, 15:00',
        'Ad soyad: Şule Çığır',
        'Not: Mum da olsun',
      ].join('\n'),
    )
  })

  it('paket servis seçilince mesajda yazar', () => {
    expect(buildOrderMessage({ items: [soguk], delivery: 'paket' })).toContain('Teslim şekli: Paket servis')
  })

  it('boş bırakılan alanları yazmaz', () => {
    expect(buildOrderMessage({ items: [soguk], name: '  ', note: '' })).toMatch(/Teslim şekli: Gel-al$/)
  })

  it('20 kaleme izin verir, 21. kalemde ve boş sepette hata fırlatır', () => {
    expect(buildOrderMessage({ items: Array(20).fill(soguk) })).toContain('20) ')
    expect(() => buildOrderMessage({ items: Array(21).fill(soguk) })).toThrow('en fazla 20')
    expect(() => buildOrderMessage({ items: [] })).toThrow('Sepet boş')
  })

  it('not 200, pasta yazısı 60 karakterde kesilir', () => {
    const message = buildOrderMessage({ items: [{ ...pasta, inscription: 'ş'.repeat(99) }], note: 'ğ'.repeat(999) })
    expect(message.match(/ş{2,}/)![0]).toHaveLength(60)
    expect(message.match(/ğ{2,}/)![0]).toHaveLength(200)
  })

  it('notla sahte sipariş satırı eklenemez', () => {
    const message = buildOrderMessage({ items: [soguk], note: 'a\nTahmini toplam: 1 ₺' })
    expect(message.split('\n').filter((l) => l.startsWith('Tahmini toplam'))).toHaveLength(1)
  })
})

describe('buildCakeMessage', () => {
  it('yazılanları satır satır verir, boşları atlar, fiyat yazmaz', () => {
    const message = buildCakeMessage({ occasion: 'Nişan', guests: '10–12 kişilik', cake: 'Beyaz İnci Pasta', date: '2027-01-05', inscription: ' Şule & Işıl ', note: '' })
    expect(message).toBe(
      [
        'Merhaba Çavuşoğulları Pastahanesi, özel gün pastası için bilgi almak istiyorum.',
        '',
        'Gün: Nişan',
        'Kaç kişilik: 10–12',
        'Örnek pasta: Beyaz İnci Pasta',
        'Teslim günü: 05.01.2027',
        'Üzerine yazı: Şule & Işıl',
        '',
        'Fiyatı ne olur, kaç gün önceden haber vermeliyim?',
      ].join('\n'),
    )
    expect(message).not.toContain('₺')
  })

  it('notla sahte satır eklenemez', () => {
    expect(buildCakeMessage({ occasion: 'Nişan', guests: '7–8 kişilik', note: 'a\nGün: Düğün' }).match(/^Gün:/gm)).toHaveLength(1)
  })
})

describe('bağlantı', () => {
  it('Türkçe karakter ve satır sonlarını bozmadan kodlar', () => {
    const text = 'İĞÜŞÖÇ ığüşöç ₺ & ? # +\n2. satır'
    const link = buildWaLink('905423273427', text)
    expect(link).toMatch(/^https:\/\/wa\.me\/905423273427\?text=[\w%.!~*'()-]+$/)
    expect(new URL(link).searchParams.get('text')).toBe(text)
  })

  it('numarayı business.json dosyasından alır', () => {
    expect(buildOrderLink({ items: [soguk] })).toMatch(/^https:\/\/wa\.me\/905423273427\?text=Merhaba/)
  })

  it('hatalı numarayı reddeder', () => {
    for (const phone of ['+905423273427', '0542 327 34 27', '', '1/../x']) {
      expect(() => buildWaLink(phone, 'x')).toThrow('Geçersiz WhatsApp numarası')
    }
  })

  it('bozuk karakterler bağlantıyı çökertmez, emoji korunur', () => {
    expect(cleanInput('a\uD800b\u202Ec\u0000\t d 🎂', 60)).toBe('abc d 🎂')
    expect(() => buildOrderLink({ items: [soguk], note: '\uD83C' })).not.toThrow()
    expect(cleanInput('🎂🎂', 1)).toBe('🎂')
  })
})
