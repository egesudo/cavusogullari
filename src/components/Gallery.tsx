import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { shots } from '../data'
import { afterExit } from '../lib/motion'
import Icon from './Icon'
import Picture from './Picture'

const roundButton = 'inline-flex size-12 cursor-pointer items-center justify-center rounded-full border-2 border-granit-700 text-mermer-100 hover:border-altin-300 hover:text-altin-300'

/** Dükkândan gerçek kareler. Dokununca büyür; pencerede düğme veya ok tuşlarıyla gezilir. */
export default function Gallery() {
  const [index, setIndex] = useState<number | null>(null)
  return (
    <>
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:grid-rows-2">
        {shots.map((s, i) => (
          <li key={s.name} className={i === 0 ? 'col-span-2 row-span-2' : ''}>
            <button
              type="button"
              aria-haspopup="dialog"
              aria-label={`${s.title}, büyüt`}
              onClick={() => setIndex(i)}
              className="group relative block size-full cursor-zoom-in overflow-hidden rounded-card"
            >
              <Picture
                name={s.name}
                alt={s.alt}
                sizes={i === 0 ? '(min-width: 1152px) 34rem, (min-width: 1024px) 48vw, 92vw' : '(min-width: 1152px) 17rem, (min-width: 1024px) 24vw, 46vw'}
                className="aspect-square size-full object-cover transition-transform duration-(--dur-slow) ease-out group-hover:scale-104 motion-reduce:transform-none"
              />
              <span aria-hidden className="absolute inset-x-0 bottom-0 bg-linear-to-t from-granit-900/85 to-transparent px-4 pt-12 pb-3 text-left font-serif font-semibold text-white sm:text-lg">{s.title}</span>
            </button>
          </li>
        ))}
      </ul>
      {index !== null && <Viewer index={index} onMove={setIndex} onClose={() => setIndex(null)} />}
    </>
  )
}

function Viewer({ index, onMove, onClose }: { index: number; onMove: (i: number) => void; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    if (!dialog.current!.open) dialog.current!.showModal()
  }, [])
  const shot = shots[index]
  const move = (by: number) => onMove((index + by + shots.length) % shots.length)
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') move(1)
    if (e.key === 'ArrowLeft') move(-1)
  }
  return (
    <dialog
      ref={dialog}
      onClose={(e) => afterExit(e.currentTarget, onClose)}
      onKeyDown={onKeyDown}
      aria-label="Dükkândan kareler"
      className="pencere m-auto w-[min(94vw,46rem)] max-w-none rounded-card bg-granit-900 p-3 text-mermer-100 backdrop:bg-granit-900/85 sm:p-4"
      {...{ closedby: 'any' }}
    >
      <Picture key={shot.name} name={shot.name} alt={shot.alt} sizes="(min-width: 800px) 44rem, 90vw" priority className="max-h-[70svh] w-full rounded-xl object-contain" />
      <div className="mt-3 flex items-center justify-between gap-3">
        <p aria-live="polite" className="font-serif text-lg font-semibold text-altin-300">
          {shot.title} <span className="font-sans text-sm font-normal text-mermer-100">{index + 1} / {shots.length}</span>
        </p>
        <div className="flex gap-2">
          <button type="button" onClick={() => move(-1)} aria-label="Önceki kare" className={roundButton}><Icon name="sagOk" className="size-5 rotate-180" /></button>
          <button type="button" onClick={() => move(1)} aria-label="Sonraki kare" className={roundButton}><Icon name="sagOk" className="size-5" /></button>
          <button type="button" onClick={() => dialog.current!.close()} aria-label="Kapat" className={roundButton}><Icon name="kapat" className="size-5" /></button>
        </div>
      </div>
    </dialog>
  )
}
