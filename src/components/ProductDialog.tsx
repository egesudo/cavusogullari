import { useEffect, useId, useRef, useState } from 'react'
import type { Product } from '../data/types'
import { allergenNote } from '../lib/allergens'
import { formatPrice, priceFor, type Selection } from '../lib/pricing'
import { LIMITS } from '../lib/whatsapp'
import AddButton from './AddButton'
import Icon from './Icon'
import Picture from './Picture'
import ProductOptions from './ProductOptions'
import QtyStepper from './QtyStepper'

interface Props {
  product: Product
  initial: Selection
  onClose: () => void
}

/** Ürün detayı: boy/gramaj, adet ve pastada üzerine yazı. Tarayıcının kendi dialog'u odağı içeride tutar, Esc kapatır. */
export default function ProductDialog({ product: p, initial, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const id = useId()
  const [selection, setSelection] = useState(initial)
  const [inscription, setInscription] = useState('')

  useEffect(() => {
    if (!dialog.current!.open) dialog.current!.showModal()
  }, [])

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      aria-labelledby={`${id}-ad`}
      className="m-auto w-[calc(100%-1.5rem)] max-w-lg rounded-card border border-mermer-300 bg-kutu-50 text-granit-900 backdrop:bg-granit-900/70"
      {...{ closedby: 'any' }}
    >
      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <h2 id={`${id}-ad`} className="text-2xl font-semibold">{p.name}</h2>
          <button
            type="button"
            onClick={() => dialog.current!.close()}
            aria-label="Kapat"
            className="-mt-1 -mr-1 inline-flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-full text-kirmizi-600 hover:bg-mermer-100"
          >
            <Icon name="kapat" />
          </button>
        </div>
        <div className="mt-3 flex gap-4">
          <div className="size-28 shrink-0 sm:size-40">
            <Picture name={p.image.src} alt={p.image.alt} sizes="10rem" priority className="size-full rounded-xl object-cover" />
          </div>
          <p>{p.description || p.short || p.group}</p>
        </div>

        <div className="mt-5 space-y-5">
          <ProductOptions product={p} selection={selection} onChange={setSelection} />
          <fieldset>
            <legend className="mb-2 text-sm font-semibold">Adet</legend>
            <QtyStepper qty={selection.qty} onChange={(qty) => setSelection({ ...selection, qty })} />
          </fieldset>
          {p.category === 'yas-pasta' && (
            <div>
              <label htmlFor={`${id}-yazi`} className="mb-2 block text-sm font-semibold">Pastanın üzerine yazı (isteğe bağlı)</label>
              <input
                id={`${id}-yazi`}
                type="text"
                value={inscription}
                onChange={(e) => setInscription(e.target.value)}
                maxLength={LIMITS.inscription}
                autoComplete="off"
                aria-describedby={`${id}-sinir`}
                className="min-h-12 w-full rounded-xl border-2 border-granit-700 bg-white px-4"
              />
              <p id={`${id}-sinir`} className="mt-1 text-sm">En fazla {LIMITS.inscription} karakter.</p>
            </div>
          )}
        </div>

        <p aria-live="polite" className="mt-6">
          <span className="font-serif text-3xl font-semibold text-kirmizi-600">{formatPrice(priceFor(p.pricing, selection))}</span>{' '}
          <span className="text-sm">KDV dahil</span>
        </p>
        <div className="mt-3">
          <AddButton line={{ id: p.id, ...selection, inscription }} name={p.name} onAdded={() => dialog.current!.close()} />
        </div>
        <p className="mt-4 text-sm">{allergenNote}</p>
      </div>
    </dialog>
  )
}
