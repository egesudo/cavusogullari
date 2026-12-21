import { useEffect, useRef } from 'react'
import { countOf, openCart, toItem, useCart } from '../lib/cart'
import { riseIn } from '../lib/effects'
import { orderTotal } from '../lib/whatsapp'
import Icon from './Icon'
import Price from './Price'

/** Mobilde sayfanın altına yapışan sepet özeti. Sayfanın son öğesidir, alt bilgiyi örtmez. */
export default function CartBar() {
  const lines = useCart((s) => s.lines)
  const bar = useRef<HTMLDivElement>(null)
  const shown = lines.length > 0
  useEffect(() => {
    if (shown) riseIn(bar.current)
  }, [shown])
  if (!shown) return null
  return (
    <div ref={bar} className="alt-cubuk sticky bottom-0 z-(--z-cubuk) border-t border-mermer-300 bg-kutu-50 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={openCart}
        className="flex min-h-13 w-full cursor-pointer touch-manipulation items-center transition-[scale,background-color] duration-(--dur-fast) gap-3 rounded-full bg-kirmizi-600 px-5 font-semibold text-white active:scale-98 active:bg-kirmizi-900 motion-reduce:transform-none"
      >
        <Icon name="sepet" />
        Sepet ({countOf(lines)})
        <Price value={orderTotal(lines.flatMap((l) => toItem(l) ?? []))} className="ml-auto text-xl" />
        <Icon name="sagOk" className="size-5" />
      </button>
    </div>
  )
}
