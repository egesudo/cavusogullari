import { useState } from 'react'
import type { Product } from '../data/types'
import { firstChoice, formatPrice, priceFor } from '../lib/pricing'
import { buildAskLink, buildOrderLink } from '../lib/whatsapp'
import Button from './Button'
import Card from './Card'
import Picture from './Picture'
import ProductDialog from './ProductDialog'
import ProductOptions from './ProductOptions'
import SliceReveal from './SliceReveal'
import WhatsAppIcon from './WhatsAppIcon'

interface Props {
  product: Product
  /** Katalog satırı: küçük görsel solda. Kapalıyken görsel üstte ve büyük (ana sayfa). */
  compact?: boolean
}

/** Faz 7'de WhatsApp düğmesinin yerini "Sepete ekle" alır. */
export default function ProductCard({ product: p, compact = false }: Props) {
  const [selection, setSelection] = useState(() => firstChoice(p.pricing))
  const [open, setOpen] = useState(false)

  return (
    <Card as="article" className={`h-full ${compact ? 'grid grid-cols-[7rem_1fr] grid-rows-[auto_1fr] gap-4 p-4 sm:grid-cols-[9rem_1fr]' : 'flex flex-col'}`}>
      {compact ? (
        <Picture name={p.image.src} alt={p.image.alt} sizes="9rem" className="aspect-square w-full rounded-xl object-cover" />
      ) : (
        <SliceReveal>
          <Picture name={p.image.src} alt={p.image.alt} sizes="(min-width: 1024px) 22rem, (min-width: 640px) 45vw, 90vw" className="aspect-4/5 w-full object-cover" />
        </SliceReveal>
      )}
      <div className={compact ? '' : 'p-5 pb-4'}>
        <h3 className={`font-semibold ${compact ? 'text-xl' : 'text-2xl'}`}>{p.name}</h3>
        {p.short && <p className="mt-1">{p.short}</p>}
      </div>
      <div className={`flex flex-1 flex-col ${compact ? 'col-span-2' : 'px-5 pb-5'}`}>
        {p.available && <ProductOptions product={p} selection={selection} onChange={setSelection} />}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-3 pt-4">
          {p.available ? (
            <p aria-live="polite">
              <span className="font-serif text-3xl font-semibold text-kakao-700">{formatPrice(priceFor(p.pricing, selection))}</span>{' '}
              <span className="text-sm whitespace-nowrap">KDV dahil</span>
            </p>
          ) : (
            <p className="font-semibold">Şu an tükendi</p>
          )}
          {p.available && (
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-haspopup="dialog"
              className="min-h-11 cursor-pointer font-semibold text-kakao-700 underline underline-offset-4 hover:no-underline"
            >
              {p.category === 'yas-pasta' ? 'Yazı ve adet ekle' : 'Adet seç'}
              <span className="sr-only">: {p.name}</span>
            </button>
          )}
          <Button
            variant="whatsapp"
            href={p.available ? buildOrderLink({ items: [{ product: p, selection }] }) : buildAskLink(p.name)}
            icon={<WhatsAppIcon />}
            className="w-full"
          >
            {p.available ? 'WhatsApp’tan sipariş ver' : 'WhatsApp’tan sor'}
            <span className="sr-only">: {p.name}</span>
          </Button>
        </div>
      </div>
      {open && <ProductDialog product={p} initial={selection} onClose={() => setOpen(false)} />}
    </Card>
  )
}
