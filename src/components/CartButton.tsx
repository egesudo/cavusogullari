import { useRef } from 'react'
import { countOf, openCart, useCart } from '../lib/cart'
import { pop, useOnChange } from '../lib/effects'
import Icon from './Icon'

/** Üst çubuktaki sepet düğmesi */
export default function CartButton({ className = '' }: { className?: string }) {
  const count = useCart((s) => countOf(s.lines))
  const badge = useRef<HTMLSpanElement>(null)
  useOnChange(count, () => pop(badge.current))
  return (
    <button
      type="button"
      data-sepet
      aria-haspopup="dialog"
      aria-label={count ? `Sepeti aç, ${count} ürün` : 'Sepeti aç, boş'}
      onClick={openCart}
      className={`relative size-12 cursor-pointer items-center justify-center rounded-full border-2 border-granit-700 hover:bg-mermer-100 ${className}`}
    >
      <Icon name="sepet" />
      {count > 0 && (
        <span ref={badge} className="absolute -top-2 -right-2 flex h-6 min-w-6 items-center justify-center rounded-full bg-kirmizi-600 px-1 text-sm font-semibold text-white">
          {count}
        </span>
      )}
    </button>
  )
}
