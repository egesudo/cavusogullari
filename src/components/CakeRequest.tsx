import { useEffect, useId, useState, type MouseEvent } from 'react'
import { cakeSizes, occasions, photoNote, productsIn } from '../data'
import { clearDraft, readDraft } from '../lib/cake-draft'
import { pickupError, today } from '../lib/pickup'
import { buildCakeLink, LIMITS } from '../lib/whatsapp'
import Button from './Button'
import CakeArt from './CakeArt'
import ChipGroup from './ChipGroup'
import Icon from './Icon'
import Picture from './Picture'
import ThankYou from './ThankYou'
import WhatsAppIcon from './WhatsAppIcon'

const cakes = productsIn('yas-pasta')
const labelClass = 'mb-2 block text-sm font-semibold'
const fieldClass = 'min-h-12 w-full rounded-xl border-2 border-granit-700 bg-white px-4 aria-invalid:border-kirmizi-600'

/** Özel gün pastası isteği. Fiyat hesaplamaz, yazılanlar yalnızca WhatsApp mesajına girer, hiçbir yere kaydedilmez. */
export default function CakeRequest() {
  const id = useId()
  // Ana sayfadaki canlı pastadan gelindiyse seçimler aynen sürer. Sayfa doğrudan açılınca taslak yoktur, ilk HTML ile aynı başlar.
  const [form, setForm] = useState(() => ({ occasion: occasions.occasions[0], guests: cakeSizes[0], cake: '', date: '', inscription: '', note: '', ...readDraft() }))
  useEffect(clearDraft, [])
  const [checked, setChecked] = useState(false)
  const [sent, setSent] = useState(false)
  const set = (patch: Partial<typeof form>) => setForm({ ...form, ...patch })
  const error = pickupError(form.date, '')
  const cake = cakes.find((p) => p.id === form.cake)

  const send = (e: MouseEvent<HTMLElement>) => {
    setChecked(true)
    if (!error) return void setSent(true)
    e.preventDefault()
    document.getElementById(`${id}-tarih`)?.focus()
  }

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[7fr_5fr] lg:gap-16">
      <div className="space-y-9">
        <ChipGroup step="01" legend="Hangi gün için?" options={occasions.occasions.map((o) => ({ value: o, label: o }))} value={form.occasion} onChange={(occasion) => set({ occasion })} />
        <ChipGroup step="02" legend="Kaç kişilik?" options={cakeSizes.map((s) => ({ value: s, label: s.replace(' kişilik', '') }))} value={form.guests} onChange={(guests) => set({ guests })} />

        <fieldset>
          <legend className="mb-2 text-sm font-semibold">Beğendiğiniz bir pasta var mı? (isteğe bağlı)</legend>
          <ul className="grid grid-cols-3 gap-x-3 gap-y-4 sm:grid-cols-5">
            {cakes.map((p) => (
              <li key={p.id}>
                <label className="group relative block cursor-pointer touch-manipulation">
                  {/* Yeniden dokununca seçim kalkar */}
                  <input
                    type="checkbox"
                    checked={form.cake === p.id}
                    onChange={(e) => set({ cake: e.target.checked ? p.id : '' })}
                    className="peer absolute inset-0 z-10 size-full cursor-pointer opacity-0"
                  />
                  <span className="block overflow-hidden rounded-xl border-3 border-transparent transition-[border-color] duration-(--dur-fast) peer-checked:border-granit-900 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-karamel-500">
                    <Picture name={p.image.src} alt="" sizes="(min-width: 1024px) 7rem, (min-width: 640px) 18vw, 29vw" className="aspect-square w-full object-cover transition-transform duration-(--dur-slow) ease-out group-hover:scale-104 motion-reduce:transform-none" />
                  </span>
                  <span className="absolute top-2 right-2 flex size-7 items-center justify-center rounded-full bg-granit-900 text-white opacity-0 transition-opacity duration-(--dur-fast) peer-checked:opacity-100"><Icon name="onay" className="size-4" /></span>
                  <span className="mt-2 block text-sm leading-snug font-semibold">{p.name}</span>
                </label>
              </li>
            ))}
          </ul>
          {photoNote && <p className="mt-3 text-sm">{photoNote}</p>}
        </fieldset>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor={`${id}-tarih`} className={labelClass}>Teslim günü</label>
            <input
              id={`${id}-tarih`}
              type="date"
              min={today()}
              value={form.date}
              onChange={(e) => set({ date: e.target.value })}
              onBlur={() => setChecked(true)}
              aria-invalid={(checked && error !== null) || undefined}
              aria-describedby={`${id}-hata`}
              className={fieldClass}
            />
            <p id={`${id}-hata`} role="alert" className="mt-1 text-sm font-semibold text-kirmizi-600">{checked && error?.text}</p>
          </div>
          <div>
            <label htmlFor={`${id}-yazi`} className={labelClass}>Pastanın üzerine yazı</label>
            <input id={`${id}-yazi`} type="text" autoComplete="off" placeholder={occasions.samples[occasions.occasions.indexOf(form.occasion)]} maxLength={LIMITS.inscription} value={form.inscription} onChange={(e) => set({ inscription: e.target.value })} className={fieldClass} />
          </div>
        </div>
        <div>
          <label htmlFor={`${id}-not`} className={labelClass}>Aklınızdaki pasta</label>
          <textarea id={`${id}-not`} rows={3} maxLength={LIMITS.note} value={form.note} onChange={(e) => set({ note: e.target.value })} aria-describedby={`${id}-sayac`} className={`${fieldClass} py-3`} />
          <p id={`${id}-sayac`} className="mt-1 text-sm">Renk, tat, süsleme. Alerjiniz varsa mutlaka yazın. {form.note.length}/{LIMITS.note}</p>
        </div>
      </div>

      <section aria-labelledby={`${id}-ozet`} className="overflow-hidden rounded-card bg-granit-900 text-mermer-100 shadow-kart-ust lg:sticky lg:top-32">
        <div className="pasta-tezgah">
          <CakeArt occasion={form.occasion} tiers={cakeSizes.indexOf(form.guests) + 1} inscription={form.inscription} className="mx-auto block w-full max-w-sm px-6 pt-12 pb-2" />
        </div>
        <div className="p-6 sm:p-8">
          <h2 id={`${id}-ozet`} className="font-serif text-2xl font-zarif text-altin-300">{form.occasion === occasions.occasions.at(-1) ? 'Özel gün' : form.occasion} pastası</h2>
          {form.inscription.trim() && <p className="mt-2 font-serif text-xl break-words">“{form.inscription.trim()}”</p>}
          <dl className="mt-5 divide-y divide-granit-700 border-y border-granit-700">
            {[
              ['Kaç kişilik', form.guests.replace(' kişilik', '')],
              ['Örnek pasta', cake?.name ?? 'Seçilmedi'],
              ['Teslim günü', form.date && !error ? form.date.split('-').reverse().join('.') : 'Seçilmedi'],
            ].map(([term, value]) => (
              <div key={term} className="flex justify-between gap-6 py-2.5">
                <dt>{term}</dt>
                <dd className="flex items-center justify-end gap-3 text-right font-semibold">
                  {term === 'Örnek pasta' && cake && <Picture key={cake.id} name={cake.image.src} alt="" sizes="3rem" className="size-10 shrink-0 rounded-lg object-cover" />}
                  {value}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-sm">Fiyatı ve hazırlık süresini WhatsApp’ta konuşuruz. Mesajı göndermeden önce değiştirebilirsiniz.</p>
          <Button variant="whatsapp" href={buildCakeLink({ ...form, cake: cake?.name })} icon={<WhatsAppIcon />} onClick={send} className="mt-5 w-full">
            WhatsApp’ta sorun
          </Button>
          {sent && <ThankYou again={buildCakeLink({ ...form, cake: cake?.name })} className="mt-8 border-t border-granit-700 pt-8" />}
        </div>
      </section>
    </div>
  )
}
