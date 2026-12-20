import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { shots } from '../data'
import { afterExit } from '../lib/motion'
import Icon from './Icon'
import Picture from './Picture'

const roundButton = 'inline-flex size-12 cursor-pointer items-center justify-center rounded-full border-2 border-granit-700 text-mermer-100 hover:border-altin-300 hover:text-altin-300'

/** Damla: ortası x, ucu y, yarı genişliği r (300 birimlik kenarda) */
type Drop = [x: number, y: number, r: number]
/** Üst kenardan akan sos: damlaların yanları düz, uçları yuvarlak iner */
const pour = (base: number, drops: Drop[]) =>
  `M0 0V${base}${drops.map(([x, y, r]) => `H${x - r - 5}q5 0 5 5V${y - r}a${r} ${r} 0 0 0 ${2 * r} 0V${base + 5}q0-5 5-5`).join('')}H300V0Z`
/** Her baskının akışı farklıdır */
const flows: Drop[][] = [
  [[26, 44, 9], [76, 72, 11], [128, 38, 9], [178, 58, 12], [230, 40, 8], [276, 66, 10]],
  [[24, 62, 11], [74, 40, 9], [126, 76, 12], [180, 42, 9], [228, 60, 10], [276, 38, 9]],
  [[28, 40, 9], [78, 56, 11], [130, 38, 8], [180, 74, 12], [232, 44, 9], [276, 58, 10]],
]

/** Çikolata ve altından taşan krema (süs) */
function Pour({ drops }: { drops: Drop[] }) {
  return (
    <svg viewBox="0 0 300 96" aria-hidden className="pointer-events-none absolute inset-x-0 top-0 w-full">
      <path className="fill-krema" d={pour(28, drops.map(([x, y, r]) => [x + 3, y + 13, r + 5]))} />
      <path className="fill-cikolata" d={pour(19, drops)} />
      <path className="stroke-white/40" fill="none" strokeWidth="3" strokeLinecap="round" d={drops.filter(([, y]) => y > 50).map(([x, y, r]) => `M${x - r / 2} ${y - 26}v12`).join('')} />
    </svg>
  )
}

/** Dükkândan gerçek kareler: tezgâha saçılmış baskılar (.baskilar, index.css). Dokununca büyür, düğme veya ok tuşlarıyla gezilir. */
export default function Gallery() {
  const [index, setIndex] = useState<number | null>(null)
  return (
    <>
      <ul className="baskilar">
        {shots.map((s, i) => (
          <li key={s.name} className="baski belir">
            <button type="button" aria-haspopup="dialog" aria-label={`${s.title}, büyüt`} onClick={() => setIndex(i)} className="baski-kenar relative block w-full cursor-zoom-in">
              <Picture name={s.name} alt={s.alt} sizes="(min-width: 1152px) 20rem, (min-width: 640px) 30vw, 60vw" className="w-full" />
              <Pour drops={flows[i % flows.length]} />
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
        <p aria-live="polite">
          <span className="sr-only">{shot.title}, </span>{index + 1} / {shots.length}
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
