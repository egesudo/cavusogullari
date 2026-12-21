import { useRef } from 'react'
import { slideIn, useOnChange } from '../lib/effects'
import { formatPrice } from '../lib/pricing'

/** A7: seçime göre değişen tutar. Kart, ürün penceresi, sepet ve mobil çubuk. */
export default function Price({ value, className = 'text-ara text-kirmizi-600' }: { value: number; className?: string }) {
  const text = useRef<HTMLSpanElement>(null)
  useOnChange(value, (before) => slideIn(text.current, value > before ? 10 : -10))
  return (
    <span ref={text} className={`inline-block font-serif font-semibold ${className}`}>
      {formatPrice(value)}
    </span>
  )
}
