import { beforeEach, describe, expect, it } from 'vitest'
import { addTo, addToCart, clearCart, countOf, keyOf, parseCart, removeLine, undoRemove, useCart, type Line } from './cart'
import { pickupError, today } from './pickup'

const ekler: Line = { id: 'cikolatali-ekler', grams: 500, qty: 1 }
const pasta: Line = { id: 'kus-yuvasi', size: '10–12 kişilik', qty: 1, inscription: 'Işıl' }

describe('sepet', () => {
  beforeEach(() => useCart.setState({ lines: [], undo: null }))

  it('aynı seçim tek satırda toplanır, farklı gramaj ve yazı ayrı kalır', () => {
    addToCart(ekler)
    addToCart({ ...ekler, qty: 2 })
    addToCart({ ...ekler, grams: 1000 })
    addToCart(pasta)
    addToCart({ ...pasta, inscription: '  Işıl ' })
    addToCart({ ...pasta, inscription: '' })
    expect(useCart.getState().lines.map((l) => l.qty)).toEqual([3, 1, 2, 1])
    expect(countOf(useCart.getState().lines)).toBe(7)
  })

  it('satır başına 20 adet, sepette 20 kalem sınırı var', () => {
    expect(addTo([{ ...ekler, qty: 19 }], { ...ekler, qty: 5 })![0].qty).toBe(20)
    const full = Array.from({ length: 20 }, (_, i) => ({ ...pasta, inscription: `Yazı ${i}` }))
    useCart.setState({ lines: full })
    expect(addToCart(ekler)).toBe(false)
    expect(useCart.getState().lines).toHaveLength(20)
  })

  it('çıkarma ve boşaltma geri alınır', () => {
    addToCart(ekler)
    addToCart(pasta)
    removeLine(keyOf(ekler))
    expect(useCart.getState().lines).toEqual([pasta])
    undoRemove()
    clearCart()
    expect(useCart.getState().lines).toEqual([])
    undoRemove()
    expect(useCart.getState().lines).toHaveLength(2)
  })

  it('kayıtlı sepetin yalnızca geçerli satırlarını okur', () => {
    const bad = [null, 5, {}, { ...ekler, id: 'yok' }, { ...ekler, grams: 1 }, { ...ekler, qty: 0 }, { ...ekler, qty: 1e9 }, { ...ekler, qty: '2' }, { ...pasta, size: 'dev' }]
    expect(parseCart(JSON.stringify([...bad, ekler, { ...pasta, inscription: 'a\nb', price: 1 }]))).toEqual([ekler, { ...pasta, inscription: 'a b' }])
    for (const raw of [null, '', '{', '{}', '"x"']) expect(parseCart(raw)).toEqual([])
  })
})

describe('teslim zamanı', () => {
  const now = new Date('2026-12-24T12:00:00Z') // İstanbul 15:00

  it.each([
    ['', '', undefined],
    ['2026-12-24', '', undefined],
    ['2026-12-24', '15:30', undefined],
    ['2026-12-25', '09:00', undefined],
    ['2026-12-23', '', 'date'],
    ['12026-12-25', '', 'date'],
    ['', '15:30', 'date'],
    ['2026-12-25', '08:59', 'time'],
    ['2026-12-25', '00:00', 'time'],
    ['2026-12-24', '15:00', 'time'],
  ])('%s %s → %s', (date, time, field) => {
    expect(pickupError(date, time, now)?.field).toBe(field)
  })

  it('bugün İstanbul gününe göredir', () => {
    expect(today(new Date('2026-12-24T22:00:00Z'))).toBe('2026-12-25')
  })
})
