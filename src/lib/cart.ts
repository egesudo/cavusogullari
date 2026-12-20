import { create } from 'zustand'
import { products } from '../data'
import { priceFor } from './pricing'
import { cleanInput, LIMITS, type Delivery, type OrderItem } from './whatsapp'

const KEY = 'sepet'
export const MAX_QTY = 20

export interface Line {
  /** products.json kimliği. Fiyat saklanmaz, her zaman güncel veriden hesaplanır. */
  id: string
  grams?: number
  size?: string
  inscription?: string
  qty: number
}

/** Teslim bilgileri yalnızca sayfa açıkken bellekte durur, cihaza yazılmaz. */
export interface PickupForm {
  date: string
  time: string
  name: string
  note: string
  delivery: Delivery
}

interface CartState {
  lines: Line[]
  open: boolean
  form: PickupForm
  /** Son çıkarma veya boşaltmadan önceki hali: "Geri al" için */
  undo: Line[] | null
  /** Ekran okuyucuya duyurulan son olay */
  message: string
}

export const useCart = create<CartState>(() => ({
  lines: [],
  open: false,
  form: { date: '', time: '', name: '', note: '', delivery: 'gel-al' },
  undo: null,
  message: '',
}))

export const keyOf = ({ id, grams, size, inscription }: Line) => JSON.stringify([id, grams, size, inscription || undefined])
export const countOf = (lines: Line[]) => lines.reduce((sum, l) => sum + l.qty, 0)

/** Satırı ürüne bağlar. Ürün kalktıysa, tükendiyse veya seçim geçersizse null. */
export function toItem({ id, grams, size, inscription, qty }: Line): OrderItem | null {
  const product = products.find((p) => p.id === id)
  if (!product?.available || qty > MAX_QTY) return null
  const selection = { grams, size, qty }
  try {
    priceFor(product.pricing, selection)
  } catch {
    return null
  }
  return { product, selection, inscription }
}

/** Aynı ürün, seçim ve yazı tek satırda toplanır. Yeni satıra yer yoksa null. */
export function addTo(lines: Line[], line: Line): Line[] | null {
  const key = keyOf(line)
  if (lines.some((l) => keyOf(l) === key)) {
    return lines.map((l) => (keyOf(l) === key ? { ...l, qty: Math.min(l.qty + line.qty, MAX_QTY) } : l))
  }
  return lines.length < LIMITS.items ? [...lines, line] : null
}

/** Cihazda saklanan sepeti okur. Bozuk, eski veya elle değiştirilmiş satırlar atılır. */
export function parseCart(raw: string | null): Line[] {
  let data: unknown
  try {
    data = JSON.parse(raw ?? '[]')
  } catch {
    return []
  }
  if (!Array.isArray(data)) return []
  return data.reduce<Line[]>((lines, x) => {
    if (typeof x !== 'object' || x === null) return lines
    const inscription = typeof x.inscription === 'string' ? cleanInput(x.inscription, LIMITS.inscription) : ''
    const line: Line = { id: x.id, grams: x.grams, size: x.size, qty: x.qty, ...(inscription && { inscription }) }
    return toItem(line) ? (addTo(lines, line) ?? lines) : lines
  }, [])
}

export function addToCart(line: Line): boolean {
  const inscription = cleanInput(line.inscription ?? '', LIMITS.inscription) || undefined
  const lines = addTo(useCart.getState().lines, { ...line, inscription })
  const name = products.find((p) => p.id === line.id)!.name
  if (lines) useCart.setState({ lines, undo: null, message: `${name} sepete eklendi. Sepette ${countOf(lines)} ürün var.` })
  else useCart.setState({ message: `Sepet dolu, en fazla ${LIMITS.items} kalem eklenebilir.` })
  return lines !== null
}

export const setQty = (key: string, qty: number) =>
  useCart.setState(({ lines }) => ({ lines: lines.map((l) => (keyOf(l) === key ? { ...l, qty } : l)) }))

export const removeLine = (key: string) =>
  useCart.setState(({ lines }) => ({ lines: lines.filter((l) => keyOf(l) !== key), undo: lines, message: 'Ürün sepetten çıkarıldı.' }))

export const clearCart = () => useCart.setState(({ lines }) => ({ lines: [], undo: lines, message: 'Sepet boşaltıldı.' }))
export const undoRemove = () => useCart.setState(({ undo, lines }) => ({ lines: undo ?? lines, undo: null, message: 'Geri alındı.' }))
export const setForm = (patch: Partial<PickupForm>) => useCart.setState(({ form }) => ({ form: { ...form, ...patch } }))
export const openCart = () => useCart.setState({ open: true })
export const closeCart = () => useCart.setState({ open: false, undo: null })

/** Hazır HTML'de sepet boştur, kayıt sayfa açıldıktan sonra okunur. Diğer sekmelerdeki değişiklik de izlenir. */
export function watchCart() {
  const load = () => {
    try {
      useCart.setState({ lines: parseCart(localStorage.getItem(KEY)) })
    } catch {
      // Depolama kapalıysa sepet yalnızca bu sayfada yaşar.
    }
  }
  load()
  const stop = useCart.subscribe(({ lines }, before) => {
    if (lines === before.lines) return
    try {
      const text = JSON.stringify(lines)
      if (text !== localStorage.getItem(KEY)) localStorage.setItem(KEY, text)
    } catch {
      // Depolama kapalı veya dolu
    }
  })
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY || e.key === null) load()
  }
  addEventListener('storage', onStorage)
  return () => {
    stop()
    removeEventListener('storage', onStorage)
  }
}
