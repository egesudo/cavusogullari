import { useEffect, useId, useRef, useState, type MouseEvent } from 'react'
import { business } from '../data'
import { clearCart, closeCart, keyOf, removeLine, setForm, setQty, toItem, undoRemove, useCart } from '../lib/cart'
import { collapse } from '../lib/effects'
import { afterExit } from '../lib/motion'
import { pickupError, today } from '../lib/pickup'
import { formatGrams, formatPrice, priceFor } from '../lib/pricing'
import { buildOrderLink, buildOrderMessage, LIMITS, orderTotal } from '../lib/whatsapp'
import Button from './Button'
import ChipGroup from './ChipGroup'
import Icon from './Icon'
import Picture from './Picture'
import Price from './Price'
import QtyStepper from './QtyStepper'
import ThankYou from './ThankYou'
import WhatsAppIcon from './WhatsAppIcon'

const fieldClass = 'min-h-12 w-full rounded-xl border-2 border-granit-700 bg-white px-4 aria-invalid:border-kirmizi-600'
const labelClass = 'mb-1 block text-sm font-semibold'
const textButton = 'inline-flex min-h-11 cursor-pointer items-center gap-2 font-semibold text-kirmizi-600 underline underline-offset-4 hover:no-underline'

/** Sepet: mobilde alttan, masaüstünde sağdan açılır. Bilgiler yalnızca WhatsApp mesajına girer. */
export default function CartPanel() {
  const { lines, form, undo } = useCart()
  const dialog = useRef<HTMLDialogElement>(null)
  const title = useRef<HTMLHeadingElement>(null)
  const leaving = useRef(new Set<string>())
  const id = useId()
  const [checked, setChecked] = useState(false)
  const [sent, setSent] = useState(false)
  const [copy, setCopy] = useState<'kopyalandi' | 'elle' | null>(null)

  useEffect(() => {
    if (!dialog.current!.open) dialog.current!.showModal()
  }, [])

  const items = lines.flatMap((l) => toItem(l) ?? [])
  const order = { items, ...form }
  const error = pickupError(form.date, form.time)
  const shown = checked ? error : null
  const update = (patch: Partial<typeof form>) => {
    setForm(patch)
    setCopy(null)
  }
  /** Teslim zamanı hatalıysa alanı gösterir ve false döner. */
  const ready = () => {
    setChecked(true)
    if (error) document.getElementById(`${id}-${error.field}`)?.focus()
    return !error
  }
  const copyMessage = async () => {
    if (!ready()) return
    try {
      await navigator.clipboard.writeText(buildOrderMessage(order))
      setCopy('kopyalandi')
    } catch {
      setCopy('elle')
    }
  }
  const timeProps = (field: 'date' | 'time') => ({
    id: `${id}-${field}`,
    type: field,
    value: form[field],
    'aria-invalid': shown?.field === field || undefined,
    'aria-describedby': shown?.field === field ? `${id}-hata` : undefined,
    onBlur: () => setChecked(true),
    className: fieldClass,
  })

  return (
    <dialog
      ref={dialog}
      onClose={(e) => {
        afterExit(e.currentTarget, closeCart)
        // Sepeti açan düğme, sepet boşalınca gizlenmiş olabilir: odak görünür bir yerde değilse veya
        // kapanmakta olan panelde kaldıysa içeriğe geçer
        const focused = document.activeElement
        if (!focused || focused === document.body || e.currentTarget.contains(focused) || focused.getClientRects().length === 0) document.getElementById('icerik')?.focus({ preventScroll: true })
      }}
      aria-labelledby={`${id}-baslik`}
      className="pencere cekmece mx-0 mt-auto mb-0 max-h-[92dvh] w-full max-w-none flex-col rounded-t-card open:flex bg-kutu-50 text-granit-900 backdrop:bg-granit-900/70 md:mt-0 md:ml-auto md:h-dvh md:max-h-none md:max-w-md md:rounded-none"
      {...{ closedby: 'any' }}
    >
      <div className="flex items-center justify-between border-b border-mermer-300 py-2 pr-3 pl-5">
        <h2 id={`${id}-baslik`} ref={title} tabIndex={-1} className="text-2xl font-zarif focus-visible:shadow-none focus-visible:outline-none">Sepetiniz</h2>
        <button type="button" onClick={() => dialog.current!.close()} aria-label="Sepeti kapat" className="inline-flex size-12 cursor-pointer items-center justify-center rounded-full text-kirmizi-600 hover:bg-mermer-100">
          <Icon name="kapat" />
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-4">
        {sent && lines.length > 0 ? (
          <ThankYou again={buildOrderLink(order)} className="py-10">
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button variant="ikincil" onClick={() => setSent(false)}>Siparişe dön</Button>
              <Button variant="ikincil" onClick={() => { clearCart(); setSent(false); title.current!.focus() }}>Sepeti boşalt</Button>
            </div>
          </ThankYou>
        ) : (<>
        {undo && (
          <p className="mb-4 flex items-center justify-between gap-4 rounded-xl bg-mermer-100 px-4 py-1">
            {lines.length ? 'Ürün çıkarıldı.' : 'Sepet boşaltıldı.'}
            <button type="button" onClick={undoRemove} className={textButton}>Geri al</button>
          </p>
        )}

        {lines.length === 0 ? (
          <div className="py-10 text-center">
            <Icon name="sepet" className="mx-auto size-12 text-karamel-500" />
            <p className="mt-4 text-lg">Sepetiniz boş. Lezzetlerden birini seçip ekleyin.</p>
            <Button href="/lezzetlerimiz" onClick={() => dialog.current!.close()} className="mt-6">Lezzetlere göz at</Button>
          </div>
        ) : (
          <>
            <ul className="divide-y divide-mermer-300">
              {lines.map((line) => {
                const item = toItem(line)
                if (!item) return null
                const { product: p } = item
                const key = keyOf(line)
                const option = line.size ?? (p.pricing.type === 'gram' ? formatGrams(line.grams ?? p.pricing.refGrams) : 'Adet')
                return (
                  <li key={key} className="grid grid-cols-[4.5rem_1fr] gap-x-4 gap-y-2 py-4 first:pt-0">
                    <Picture name={p.image.src} alt="" sizes="4.5rem" className="aspect-square w-full rounded-xl object-cover" />
                    <div>
                      <div className="flex justify-between gap-3">
                        <h3 className="font-sans font-semibold">{p.name}</h3>
                        <p className="font-serif text-lg font-zarif whitespace-nowrap text-kirmizi-600">{formatPrice(priceFor(p.pricing, item.selection))}</p>
                      </div>
                      <p className="text-sm">{option}</p>
                      {line.inscription && <p className="text-sm break-words">Yazı: {line.inscription}</p>}
                    </div>
                    <div className="col-span-2 flex items-center justify-between">
                      <QtyStepper qty={line.qty} label={`${p.name}, ${option}`} onChange={(qty) => { setQty(key, qty); setCopy(null) }} />
                      <button
                        type="button"
                        onClick={async (e) => {
                          if (leaving.current.has(key)) return
                          leaving.current.add(key)
                          const row = e.currentTarget.closest('li')
                          title.current!.focus()
                          await collapse(row)
                          leaving.current.delete(key)
                          removeLine(key)
                          setCopy(null)
                        }}
                        className={textButton}
                      >
                        Çıkar<span className="sr-only">: {p.name}, {option}</span>
                      </button>
                    </div>
                  </li>
                )
              })}
            </ul>

            <fieldset className="mt-2 border-t border-mermer-300 pt-5">
              <legend className="sr-only">Teslim bilgileri</legend>
              <p aria-hidden className="font-serif text-xl font-zarif">Teslim bilgileri</p>
              {business.delivery.courier && (
                <div className="mt-3">
                  <ChipGroup
                    legend="Teslim şekli"
                    options={[{ value: 'gel-al', label: 'Gel-al' }, { value: 'paket', label: 'Paket servis' }]}
                    value={form.delivery}
                    onChange={(delivery) => update({ delivery })}
                  />
                </div>
              )}
              <p aria-live="polite" className="mt-3 mb-4">
                {form.delivery === 'paket' ? 'Bölgeyi ve ücreti WhatsApp’ta konuşuruz. Adresinizi orada yazabilirsiniz.' : `Siparişinizi ${business.address.street} adresinden alırsınız. ${business.branches[0].name} şubesinden almak isterseniz nota yazın.`} Aşağıdakiler isteğe bağlıdır.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="min-w-0">
                  <label htmlFor={`${id}-date`} className={labelClass}>Tarih</label>
                  <input {...timeProps('date')} min={today()} onChange={(e) => update({ date: e.target.value })} />
                </div>
                <div className="min-w-0">
                  <label htmlFor={`${id}-time`} className={labelClass}>Saat</label>
                  <input {...timeProps('time')} onChange={(e) => update({ time: e.target.value })} />
                </div>
              </div>
              <p id={`${id}-hata`} role="alert" className="mt-1 text-sm font-semibold text-kirmizi-600">{shown?.text}</p>
              <label htmlFor={`${id}-ad`} className={`${labelClass} mt-4`}>Ad soyad</label>
              <input id={`${id}-ad`} type="text" autoComplete="name" maxLength={LIMITS.name} value={form.name} onChange={(e) => update({ name: e.target.value })} className={fieldClass} />
              <label htmlFor={`${id}-not`} className={`${labelClass} mt-4`}>Not</label>
              <textarea id={`${id}-not`} rows={2} maxLength={LIMITS.note} value={form.note} onChange={(e) => update({ note: e.target.value })} aria-describedby={`${id}-sayac`} className={`${fieldClass} py-3`} />
              <p id={`${id}-sayac`} className="text-sm">Alerjiniz varsa buraya yazın. {form.note.length}/{LIMITS.note}</p>
            </fieldset>

            <p className="mt-5">Siparişiniz WhatsApp’ta netleşir. Nihai tutar ve hazırlık süresi orada teyit edilir.</p>
            <div className="mt-2 flex flex-wrap justify-between gap-x-6">
              <button type="button" onClick={copyMessage} className={textButton}><Icon name={copy === 'kopyalandi' ? 'onay' : 'kopyala'} className="size-5" />{copy === 'kopyalandi' ? 'Mesaj kopyalandı' : 'Mesajı kopyala'}</button>
              <button type="button" onClick={() => { clearCart(); setSent(false); title.current!.focus() }} className={textButton}>Sepeti boşalt</button>
            </div>
            {copy === 'elle' && (
              <div className="mt-2">
                <label htmlFor={`${id}-mesaj`} className={labelClass}>Otomatik kopyalanamadı, metni seçip kopyalayın</label>
                <textarea id={`${id}-mesaj`} readOnly rows={8} value={buildOrderMessage(order)} onFocus={(e) => e.target.select()} className={`${fieldClass} py-3`} />
              </div>
            )}
          </>
        )}
        </>)}
      </div>

      {lines.length > 0 && !sent && (
        <div className="border-t border-mermer-300 bg-mermer-100 px-5 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <p className="flex items-baseline justify-between gap-4">
            <span className="font-semibold">Tahmini toplam <span className="text-sm font-normal">(KDV dahil)</span></span>
            <output className="whitespace-nowrap"><Price value={orderTotal(items)} className="text-2xl text-kirmizi-600" /></output>
          </p>
          <Button
            variant="whatsapp"
            href={buildOrderLink(order)}
            icon={<WhatsAppIcon />}
            onClick={(e: MouseEvent<HTMLElement>) => (ready() ? setSent(true) : e.preventDefault())}
            className="mt-2 w-full"
          >
            WhatsApp’ta Siparişi Tamamla
          </Button>
        </div>
      )}
    </dialog>
  )
}
