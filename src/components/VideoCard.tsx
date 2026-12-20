import { useEffect, useRef, useState } from 'react'
import { useInView } from '../lib/in-view'
import { useMotion, useMotionOk } from '../lib/motion'
import Icon from './Icon'
import Picture from './Picture'

interface Props {
  /** public/video/<name>.mp4 ve aynı adlı kapak görseli */
  name: string
  alt: string
  sizes: string
  className?: string
}

const savesData = () => (navigator as { connection?: { saveData?: boolean } }).connection?.saveData === true

/**
 * A11 ortam videosu: sessiz, döngülü, yalnızca ekrandayken oynar ve o ana kadar indirilmez.
 * Hareket azaltma veya veri tasarrufu açıksa kapak görseli kalır, ziyaretçi isterse düğmeyle oynatır.
 */
export default function VideoCard({ name, alt, sizes, className = '' }: Props) {
  const box = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const inView = useInView(box)
  const motionOk = useMotionOk()
  const stopped = useMotion((s) => s.stopped)
  /** Ziyaretçinin düğmeyle seçimi. Footer anahtarı değişince geçersiz olur, kendiliğinden karara dönülür. */
  const [choice, setChoice] = useState<{ play: boolean; stopped: boolean } | null>(null)
  const [visible, setVisible] = useState(false)
  const wanted = choice?.stopped === stopped ? choice.play : motionOk && !savesData()
  const playing = wanted && inView

  useEffect(() => {
    const v = video.current!
    if (!playing) return v.pause()
    v.muted = true
    v.play().catch((e: DOMException) => {
      if (e.name === 'NotAllowedError') setChoice({ play: false, stopped })
    })
  }, [playing, stopped])

  return (
    <div ref={box} className={`relative overflow-hidden ${className}`}>
      <Picture name={name} alt={alt} sizes={sizes} className="size-full object-cover" />
      <video
        ref={video}
        src={`/video/${name}.mp4`}
        preload="none"
        muted
        loop
        playsInline
        disablePictureInPicture
        aria-hidden
        tabIndex={-1}
        onPlaying={() => setVisible(true)}
        className={`absolute inset-0 size-full object-cover transition-opacity duration-(--dur-slow) ${visible ? '' : 'opacity-0'}`}
      />
      <button
        type="button"
        onClick={() => setChoice({ play: !wanted, stopped })}
        aria-label={wanted ? 'Videoyu duraklat' : 'Videoyu oynat'}
        className="absolute right-4 bottom-4 inline-flex size-12 cursor-pointer items-center justify-center rounded-full bg-kakao-900 text-white hover:bg-kakao-700"
      >
        <Icon name={wanted ? 'duraklat' : 'oynat'} />
      </button>
    </div>
  )
}
