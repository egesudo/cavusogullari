import { useRef, useState } from 'react'
import { faq } from '../lib/faq'
import Icon from './Icon'

/**
 * Tarayıcının kendi akordeonu: JS olmadan ve klavyeyle çalışır, cevaplar HTML'de hazırdır.
 * Beyaz kart içinde numaralı sorular; açılınca artı çarpıya döner, cevap yumuşakça açılır (index.css ".sss").
 */
export default function Faq({ first = faq.length }: { first?: number }) {
  // İlk sorular görünür, kalanı düğmeyle aynı yerde açılır. Hepsi HTML'dedir, arama motoru verisi değişmez.
  const [all, setAll] = useState(first >= faq.length)
  const list = useRef<HTMLOListElement>(null)
  const showAll = () => {
    setAll(true)
    // Yeni gelen ilk soruya geçilir: klavye kullanan kaldığı yerden devam eder
    requestAnimationFrame(() => list.current?.querySelectorAll('summary')[first]?.focus())
  }
  return (
    <div>
      <ol ref={list} className="sss rounded-card bg-white px-5 shadow-kart-ust sm:px-8">
        {faq.map(({ q, a }, i) => (
          <li key={q} hidden={!all && i >= first} className="border-b border-mermer-300 last:border-b-0 [&:has(+[hidden])]:border-b-0">
            <details className="group">
              <summary className="flex min-h-16 cursor-pointer list-none items-center gap-3 py-5 sm:gap-6 [&::-webkit-details-marker]:hidden">
                <span aria-hidden className="w-7 shrink-0 font-serif text-sm text-granit-700">{String(i + 1).padStart(2, '0')}</span>
                <span className="flex-1 font-serif text-lg leading-snug font-zarif text-pretty sm:text-xl">{q}</span>
                <span
                  aria-hidden
                  className="flex size-10 shrink-0 items-center justify-center rounded-full border border-granit-700 transition-[background-color,color,rotate] duration-(--dur-base) ease-out group-hover:bg-mermer-100 group-open:rotate-45 group-open:border-granit-900 group-open:bg-granit-900 group-open:text-white motion-reduce:transition-none"
                >
                  <Icon name="arti" className="size-4" />
                </span>
              </summary>
              <p className="max-w-prose pb-6 pl-10 sm:pr-16 sm:pl-13">{a}</p>
            </details>
          </li>
        ))}
      </ol>
      {!all && (
        <button type="button" onClick={showAll} className="mt-6 inline-flex min-h-11 cursor-pointer items-center gap-2 font-semibold text-kirmizi-600 underline underline-offset-4">
          Tüm soruları göster ({faq.length - first} soru daha) <Icon name="asagiOk" className="size-5" />
        </button>
      )}
    </div>
  )
}
