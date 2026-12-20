import { useEffect, useState, type RefObject } from 'react'

/** Öğe ekrandayken true. once: ilk görünüşten sonra hep true kalır. */
export function useInView(ref: RefObject<Element | null>, { once = false, threshold = 0.25 } = {}) {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
        if (entry.isIntersecting && once) observer.disconnect()
      },
      { threshold },
    )
    observer.observe(ref.current!)
    return () => observer.disconnect()
  }, [ref, once, threshold])
  return inView
}
