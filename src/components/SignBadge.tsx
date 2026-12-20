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

/** Cephedeki asılı baklava tabelası, logodaki kırmızı-yeşil halkanın içinde. Süs öğesidir. */
export default function SignBadge({ text = true, spin = false, className = 'size-32' }: Props) {
  const id = useId()
  return (
    <svg viewBox={text ? '0 0 200 200' : '17 17 166 166'} aria-hidden className={`shrink-0 ${spin ? 'rozet-don' : ''} ${className}`}>
      {/* Logodaki çift halka: dışta kırmızı, içte yeşil */}
      <circle cx="100" cy="100" r={text ? 98 : 80} fill="#fff" stroke="var(--kirmizi-600)" strokeWidth="4" />
      <circle cx="100" cy="100" r={text ? 93 : 75} fill="none" stroke="var(--yesil-700)" strokeWidth="2.5" />
      {text && (
        <>
          <path id={id} d="M100 177a77 77 0 1 1 .1 0" fill="none" />
          <text fill="var(--kirmizi-600)" fontFamily="var(--font-baslik)" fontSize="17" fontWeight="700">
            <textPath href={`#${id}`} textLength="476" lengthAdjust="spacing">
              {business.brand.sign.toLocaleUpperCase('tr')} •
            </textPath>
          </text>
        </>
      )}
      <circle cx="100" cy="100" r="71" fill="var(--granit-900)" />
      <circle cx="100" cy="100" r="67" fill="var(--altin-500)" stroke="var(--altin-300)" strokeWidth="2" />
      <path d={cuts} stroke="var(--karamel-500)" strokeWidth="2.5" />
      {/* Her dilimin üstünde bir tutam fıstık: 16 eşit aralıklı nokta */}
      <circle
        cx="100" cy="100" r="48" fill="none" stroke="var(--fistik-700)" strokeWidth="8" strokeLinecap="round"
        pathLength="16" strokeDasharray="0 1" strokeDashoffset="-.5"
      />
      <circle cx="100" cy="100" r="17" fill="var(--fistik-700)" />
    </svg>
  )
}
