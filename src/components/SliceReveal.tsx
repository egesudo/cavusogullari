import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useMotionOk } from '../lib/motion'

/**
 * A2 dilim açılışı: görsel, elmastan kareye açılır. Yalnızca ekranın altında kalan ve hareketin
 * serbest olduğu durumda gizlenir; JS çalışmazsa veya hareket kapalıysa görsel hep görünür.
 */
export default function SliceReveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const box = useRef<HTMLDivElement>(null)
  const motionOk = useMotionOk()
  const [state, setState] = useState<'' | 'dilim' | 'dilim is-visible'>('')

  useEffect(() => {
    const el = box.current!
    if (!motionOk || el.getBoundingClientRect().top < innerHeight) return
    setState('dilim')
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setState('dilim is-visible')
        observer.disconnect()
      },
      { threshold: 0.2 },
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      setState('')
    }
  }, [motionOk])

  return (
    <div ref={box} className={className}>
      <div className={`size-full ${state}`}>{children}</div>
    </div>
  )
}
