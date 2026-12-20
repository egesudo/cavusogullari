import { useId } from 'react'
import { business } from '../data'

// 16 dilimin kesim çizgileri: merkezden kenara
const cuts = Array.from({ length: 16 }, (_, i) => {
  const a = (i * Math.PI) / 8
  return `M100 100L${(100 + 66 * Math.cos(a)).toFixed(1)} ${(100 + 66 * Math.sin(a)).toFixed(1)}`
}).join('')

interface Props {
  /** Çevresindeki yazı. Küçük boyutta (logo) kapatılır. */
  text?: boolean
  spin?: boolean
  className?: string
}

/** Cephedeki asılı yuvarlak baklava tabelası. Süs öğesidir. */
export default function SignBadge({ text = true, spin = false, className = 'size-32' }: Props) {
  const id = useId()
  return (
    <svg viewBox={text ? '0 0 200 200' : '28 28 144 144'} aria-hidden className={`shrink-0 ${spin ? 'rozet-don' : ''} ${className}`}>
      {text && (
        <>
          <circle cx="100" cy="100" r="99" fill="var(--kakao-900)" />
          <path id={id} d="M100 183a83 83 0 1 1 .1 0" fill="none" />
          <text fill="var(--altin-300)" fontFamily="var(--font-baslik)" fontSize="18" fontWeight="600">
            <textPath href={`#${id}`} textLength="512" lengthAdjust="spacing">
              {business.brand.sign.toLocaleUpperCase('tr')} •
            </textPath>
          </text>
        </>
      )}
      <circle cx="100" cy="100" r="71" fill="var(--kakao-900)" />
      <circle cx="100" cy="100" r="67" fill="var(--altin-500)" stroke="var(--altin-300)" strokeWidth="2" />
      <path d={cuts} stroke="var(--kakao-700)" strokeWidth="2.5" />
      {/* Her dilimin üstünde bir tutam fıstık: 16 eşit aralıklı nokta */}
      <circle
        cx="100" cy="100" r="48" fill="none" stroke="var(--fistik-700)" strokeWidth="8" strokeLinecap="round"
        pathLength="16" strokeDasharray="0 1" strokeDashoffset="-.5"
      />
      <circle cx="100" cy="100" r="17" fill="var(--fistik-700)" />
    </svg>
  )
}
