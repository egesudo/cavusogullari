import { useState } from 'react'
import type { Product } from '../data/types'
import { formatGrams, formatPrice, priceFor, type Selection } from '../lib/pricing'
import { buildOrderLink } from '../lib/whatsapp'
import Button from './Button'
import Card from './Card'
import ChipGroup from './ChipGroup'
import Picture from './Picture'
import SliceReveal from './SliceReveal'
import WhatsAppIcon from './WhatsAppIcon'

const firstChoice = ({ pricing }: Product): Selection => {
  switch (pricing.type) {
    case 'gram':
      return { grams: pricing.refGrams, qty: 1 }
    case 'boy':
      return { size: pricing.sizes[0].label, qty: 1 }
    case 'adet':
      return { qty: 1 }
  }
}

/** Faz 6–7'de alerjen, adet ve "Sepete ekle" eklenir. */
export default function ProductCard({ product: p }: { product: Product }) {
  const [selection, setSelection] = useState(() => firstChoice(p))
  const { pricing } = p

  return (
    <Card as="article" className="flex h-full flex-col">
      <SliceReveal>
        <Picture name={p.image.src} alt={p.image.alt} sizes="(min-width: 1024px) 22rem, (min-width: 640px) 45vw, 90vw" className="aspect-4/5 w-full object-cover" />
      </SliceReveal>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-2xl font-semibold">{p.name}</h3>
        <p className="mt-1 mb-4">{p.short}</p>
        {pricing.type === 'gram' && (
          <ChipGroup
            legend="Gramaj"
            options={pricing.grams.map((g) => ({ value: g, label: formatGrams(g) }))}
            value={selection.grams!}
            onChange={(grams) => setSelection({ ...selection, grams })}
          />
        )}
        {pricing.type === 'boy' && (
          <ChipGroup
            legend="Boy"
            options={pricing.sizes.map((s) => ({ value: s.label, label: s.label }))}
            value={selection.size!}
            onChange={(size) => setSelection({ ...selection, size })}
          />
        )}
        <div className="mt-auto pt-5">
          <p aria-live="polite">
            <span className="font-serif text-3xl font-semibold text-kakao-700">{formatPrice(priceFor(pricing, selection))}</span>{' '}
            <span className="text-sm">KDV dahil</span>
          </p>
          <Button
            variant="whatsapp"
            href={buildOrderLink({ items: [{ product: p, selection }] })}
            icon={<WhatsAppIcon />}
            aria-label={`${p.name}: WhatsApp’tan sipariş ver`}
            className="mt-4 w-full"
          >
            WhatsApp’tan sipariş ver
          </Button>
        </div>
      </div>
    </Card>
  )
}
