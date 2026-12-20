import { countOf, openCart, toItem, useCart } from '../lib/cart'
import { formatPrice } from '../lib/pricing'
import { orderTotal } from '../lib/whatsapp'
import Icon from './Icon'

/** Mobilde sayfanın altına yapışan sepet özeti. Sayfanın son öğesidir, alt bilgiyi örtmez. */
export default function CartBar() {
  const lines = useCart((s) => s.lines)
  if (lines.length === 0) return null
  return (
    <div className="alt-cubuk sticky bottom-0 z-40 border-t border-mermer-300 bg-kutu-50 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={openCart}
        className="flex min-h-13 w-full cursor-pointer touch-manipulation items-center gap-3 rounded-full bg-kirmizi-600 px-5 font-semibold text-white active:bg-kirmizi-900"
      >
        <Icon name="sepet" />
        Sepet ({countOf(lines)})
        <span className="ml-auto font-serif text-xl">{formatPrice(orderTotal(lines.flatMap((l) => toItem(l) ?? [])))}</span>
        <Icon name="sagOk" className="size-5" />
      </button>
    </div>
  )
}
