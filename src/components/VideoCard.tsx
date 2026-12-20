import { useEffect, useRef, useState } from 'react'
import { useInView } from '../lib/in-view'
import { useMotionOk } from '../lib/motion'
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
 * A11 ortam videosu: yarısı ekrana gelince kendiliğinden bir kez oynar, son karede durur. Bölüme
 * her dönüşte yeniden oynar. Düğmesi yoktur: klipler 5 saniyeden kısadır (WCAG 2.2.2, scripts/video.test.mjs denetler).
 * Hareket azaltma veya veri tasarrufu açıksa, ya da tarayıcı oynatmazsa kapak görseli kalır.
 */
export default function VideoCard({ name, alt, sizes, className = '' }: Props) {
  const box = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const inView = useInView(box, { threshold: 0.5 })
  const motionOk = useMotionOk()
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const v = video.current!
    if (!inView || !motionOk || savesData()) return v.pause()
    v.muted = true
    v.play().catch(() => {
      // Tarayıcı otomatik oynatmayı engelledi: kapak görseli görünmeye devam eder.
    })
  }, [inView, motionOk])

  return (
    <div ref={box} className={`relative overflow-hidden ${className}`}>
      <Picture name={name} alt={alt} sizes={sizes} className="size-full object-cover" />
      <video
        ref={video}
        src={`/video/${name}.mp4`}
        preload="none"
        muted
        playsInline
        disablePictureInPicture
        aria-hidden
        tabIndex={-1}
        onPlaying={() => setStarted(true)}
        className={`absolute inset-0 size-full object-cover transition-opacity duration-(--dur-slow) ${started ? '' : 'opacity-0'}`}
      />
    </div>
  )
}
