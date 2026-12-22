import { useState } from 'react'
import { business, reviews } from '../data'
import { formatMonth } from '../lib/format'
import { mapsUrl, reviewUrl } from '../lib/maps'
import { useMotionOk } from '../lib/motion'
import Icon from './Icon'

function ReviewList({ copy = false }: { copy?: boolean }) {
  return (
    <ul aria-hidden={copy || undefined} className="flex shrink-0 gap-5 pr-5">
      {reviews.map((r) => (
        <li key={r.id} className="relative flex w-72 shrink-0 snap-start flex-col rounded-card border border-mermer-300 bg-white p-6 shadow-kart sm:w-88">
          <p className="flex text-karamel-500">
            <span className="sr-only">5 üzerinden {r.rating} yıldız</span>
            {Array.from({ length: r.rating }, (_, i) => <Icon key={i} name="yildiz" className="size-5" />)}
          </p>
          <blockquote className="mt-3 flex-1">{r.text}</blockquote>
          <p className="mt-4 font-semibold">
            {r.author}
            {r.badge && <span className="ml-2 text-sm font-normal">{r.badge}</span>}
          </p>
        </li>
      ))}
    </ul>
  )
}

/** A10 yorum şeridi. Hareket kapalıysa klavyeyle de kaydırılabilen sabit diziye döner (ui-ux.md §6). */
export default function ReviewMarquee() {
  const motionOk = useMotionOk()
  const [paused, setPaused] = useState(false)
  const rating = business.googleRating

  return (
    <>
      {motionOk ? (
        <div className="serit-kutu overflow-hidden pb-8" onPointerDown={(e) => e.pointerType === 'touch' && setPaused(true)}>
          <div className={`serit flex w-max ${paused ? 'serit-durdu' : ''}`}>
            <ReviewList />
            <ReviewList copy />
          </div>
        </div>
      ) : (
        // Kaydırılan alan klavyeyle de gezilebilsin diye odak alır.
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        <section aria-label="Müşteri yorumları" tabIndex={0} className="snap-x scroll-px-5 overflow-x-auto p-2 pb-8 pl-5">
          <ReviewList />
        </section>
      )}
      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 px-5">
        {motionOk && (
          <button
            type="button"
            onClick={() => setPaused(!paused)}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border-2 border-granit-700 px-5 font-semibold hover:bg-kutu-50"
          >
            <Icon name={paused ? 'oynat' : 'duraklat'} className="size-5" />
            {paused ? 'Yorumları oynat' : 'Yorumları duraklat'}
          </button>
        )}
        <p>
          {formatMonth(rating.asOf)} itibarıyla Google puanı {rating.value.toLocaleString('tr-TR')}
        </p>
        <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 font-semibold text-kirmizi-600 underline underline-offset-4">
          Google’da tüm yorumlar <Icon name="disari" className="size-5" />
        </a>
        <a href={reviewUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 font-semibold text-kirmizi-600 underline underline-offset-4">
          Siz de yorum bırakın <Icon name="disari" className="size-5" />
        </a>
      </div>
    </>
  )
}
