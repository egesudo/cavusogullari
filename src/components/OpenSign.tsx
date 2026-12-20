import { business } from '../data'
import { useIsOpen } from '../lib/open-status'

/** A12 asılı tabela. Durum renkle birlikte yazıyla da söylenir. */
export default function OpenSign() {
  const open = useIsOpen()
  const { opens, closes } = business.hours
  const tone = open === null ? 'bg-granit-900' : open ? 'bg-yesil-700' : 'bg-kirmizi-600'
  return (
    <div className="tabela inline-flex flex-col items-center">
      <svg viewBox="0 0 120 36" aria-hidden className="h-9 w-30 text-granit-900" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M60 5 14 36M60 5l46 31" />
        <circle cx="60" cy="5" r="4" fill="currentColor" />
      </svg>
      <p className={`rounded-xl border-2 border-altin-500 px-6 py-3 text-center text-white ${tone}`}>
        <strong className="block font-serif text-2xl leading-tight">{open === null ? business.hours.label : open ? 'Açığız' : 'Kapalıyız'}</strong>
        <span>{opens}–{closes}</span>
      </p>
    </div>
  )
}
