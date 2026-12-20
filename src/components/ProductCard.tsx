import { useState } from 'react'
import type { Product } from '../data/types'
import { firstChoice, priceFor } from '../lib/pricing'
import { buildAskLink } from '../lib/whatsapp'
import AddButton from './AddButton'
import Button from './Button'
import Card from './Card'
import Picture from './Picture'
import Price from './Price'
import ProductDialog from './ProductDialog'
import ProductOptions from './ProductOptions'
import SliceReveal from './SliceReveal'
import WhatsAppIcon from './WhatsAppIcon'

interface Props {
  product: Product
  /** Katalog satırı: küçük görsel solda. Kapalıyken görsel üstte ve büyük (ana sayfa). */
  compact?: boolean
}

const photoClass = 'w-full object-cover transition-transform duration-(--dur-slow) ease-out group-hover:scale-104 motion-reduce:transform-none'

/** Satıştaki ürün sepete eklenir, tükenen WhatsApp'tan sorulur. */
export default function ProductCard({ product: p, compact = false }: Props) {
  const [initial] = useState(() => firstChoice(p.pricing))
  const [selection, setSelection] = useState(initial)
  const [open, setOpen] = useState(false)

  const picture = compact ? (
    <Picture name={p.image.src} alt={p.image.alt} sizes="9rem" className={`aspect-square ${photoClass}`} />
  ) : (
    <Picture name={p.image.src} alt={p.image.alt} sizes="(min-width: 1024px) 22rem, (min-width: 640px) 45vw, 90vw" className={`aspect-4/5 ${photoClass}`} />
  )
  // Görsele dokununca ayrıntı açılır. Klavyede aynı işi "Adet seç" düğmesi yapar, o yüzden ikinci durak olmaz.
  const photo = p.available ? (
    <button type="button" tabIndex={-1} aria-haspopup="dialog" aria-label={`${p.name}, büyük görsel ve ayrıntılar`} onClick={() => setOpen(true)} className="group block w-full cursor-zoom-in overflow-hidden">{picture}</button>
  ) : (
    picture
  )

  return (
    <Card as="article" className={`h-full ${compact ? 'grid grid-cols-[7rem_1fr] grid-rows-[auto_1fr] gap-4 p-4 sm:grid-cols-[9rem_1fr]' : 'flex flex-col'}`}>
      {compact ? (
        <div className="self-start overflow-hidden rounded-xl">{photo}</div>
      ) : (
        <SliceReveal>{photo}</SliceReveal>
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
              <Price value={priceFor(p.pricing, selection)} live={selection !== initial} />{' '}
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
              className="min-h-11 cursor-pointer font-semibold text-kirmizi-600 underline underline-offset-4 hover:no-underline"
            >
              {p.category === 'yas-pasta' ? 'Yazı ve adet ekle' : 'Adet seç'}
              <span className="sr-only">: {p.name}</span>
            </button>
          )}
          {p.available ? (
            <AddButton line={{ id: p.id, ...selection }} name={p.name} />
          ) : (
            <Button variant="whatsapp" href={buildAskLink(p.name)} icon={<WhatsAppIcon />} className="w-full">
              WhatsApp’tan sor<span className="sr-only">: {p.name}</span>
            </Button>
          )}
        </div>
      </div>
      {open && <ProductDialog product={p} initial={selection} onClose={() => setOpen(false)} />}
    </Card>
  )
}
