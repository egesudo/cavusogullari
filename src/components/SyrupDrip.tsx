import { useRef } from 'react'
import { useInView } from '../lib/in-view'
import { useMotionOk } from '../lib/motion'

/** A1 şerbet geçişi: koyu bölümün altından sonraki bölüme bir kez akar. Süs öğesidir. */
export default function SyrupDrip() {
  const box = useRef<HTMLDivElement>(null)
  const seen = useInView(box, { once: true, threshold: 0.1 })
  const motionOk = useMotionOk()
  return (
    <div ref={box} aria-hidden className="pointer-events-none h-16 overflow-hidden sm:h-20">
      <svg
        viewBox="0 0 1200 80"
        preserveAspectRatio="xMidYMin slice"
        className={`serbet size-full ${motionOk && !seen ? 'serbet-bekliyor' : ''}`}
      >
        <path
          fill="var(--altin-500)"
          d="M0 0H1200V14C1176 14 1172 30 1160 30S1142 12 1118 12 1094 52 1080 52 1062 14 1030 14 1004 26 990 26 972 10 938 10 914 66 898 66 880 14 846 14 822 34 808 34 792 12 758 12 736 48 720 48 702 14 668 14 646 24 632 24 616 10 590 10 568 74 552 74 534 14 500 14 478 36 464 36 446 12 412 12 390 56 374 56 356 14 322 14 300 28 286 28 268 12 234 12 212 62 196 62 178 14 144 14 122 32 108 32 90 12 62 12 40 44 26 44 12 14 0 14Z"
        />
      </svg>
    </div>
  )
}
