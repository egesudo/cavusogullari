import type { ReactNode } from 'react'

// Renkli pastane çizimleri (süs). Koyu zemine göre boyanır, hepsi 120×120. Renkler tokens.css'ten.
const Treat = ({ className = '', children }: { className?: string; children: ReactNode }) => (
  <svg viewBox="0 0 120 120" aria-hidden className={`overflow-visible ${className}`} fill="none" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
)
interface Props {
  className?: string
}

const Plate = ({ y = 90 }: { y?: number }) => (
  <>
    <ellipse cx="60" cy={y + 3} rx="56" ry="19" className="fill-mermer-300" />
    <ellipse cx="60" cy={y} rx="56" ry="18" className="fill-krema" />
    <ellipse cx="60" cy={y} rx="50" ry="15" className="stroke-altin-500" strokeWidth="1.5" />
    <ellipse cx="60" cy={y} rx="41" ry="11" className="fill-white" />
  </>
)

/** Tek baklava dilimi, üst yüzünün ortası 0,0 */
const Slice = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path className="fill-karamel-500" d="M-21 0 0 12v12L-21 12z" />
    <path className="fill-sutlu-cikolata" d="M21 0 0 12v12l21-12z" />
    <path className="stroke-altin-300" strokeWidth="1.2" d="m-21 4 21 12L21 4M-21 8 0 20 21 8" />
    <path className="fill-altin-500" d="M0-12 21 0 0 12-21 0z" />
    <path className="fill-altin-300" d="M0-12 21 0H-21z" />
    <path className="fill-fistik-700" d="M0-6 11 0.5 0 7-11 0.500z" />
    <path className="fill-fistik-500" d="M0-7 11-0.5 0 5.5-11-0.500z" />
  </g>
)

export const BaklavaPlate = ({ className }: Props) => (
  <Treat className={className}>
    <Plate />
    <Slice x={60} y={62} />
    <Slice x={37} y={75} />
    <Slice x={83} y={75} />
    <Slice x={60} y={88} />
    <Slice x={60} y={46} />
  </Treat>
)

export const TeaGlass = ({ className }: Props) => (
  <Treat className={className}>
    <ellipse cx="60" cy="107" rx="46" ry="11" className="fill-mermer-300" />
    <ellipse cx="60" cy="104" rx="46" ry="11" className="fill-krema" />
    <ellipse cx="60" cy="104" rx="39" ry="8" className="stroke-kirmizi-600" strokeWidth="2" strokeDasharray="1 5" />
    <path className="fill-kirmizi-600" d="M43.5 44h33c-2.5 7-7.5 12-7.5 19 0 9 13 15 13 26 0 9-7 14-15 14H53c-8 0-15-5-15-14 0-11 13-17 13-26 0-7-5-12-7.5-19z" />
    <path className="fill-kirmizi-900" d="M69 63c0 9 13 15 13 26 0 9-7 14-15 14h-8c9-2 14-7 14-15 0-10-8-16-4-25z" />
    <ellipse cx="60" cy="44" rx="16.5" ry="3" className="fill-karamel-500" />
    <path className="fill-white/15 stroke-krema" strokeWidth="2.2" d="M41 33h38c1 13-10 20-10 30 0 9 13 15 13 26 0 9-7 14-15 14H53c-8 0-15-5-15-14 0-11 13-17 13-26 0-10-11-17-10-30z" />
    <path className="stroke-white/60" strokeWidth="3" d="M45 88c0-6 6-11 9-17M48 40c1 4 3 7 4 10" />
    <path className="fill-white" d="m86 95 8-3 7 4v7l-8 3-7-4z" />
    <path className="stroke-mermer-300" strokeWidth="1.2" d="m86 95 7 4v7M93 99l8-3" />
    <g className="stroke-krema" strokeWidth="2.6">
      <path className="buhar" d="M50 25c-6-6 6-10 0-18" />
      <path className="buhar [animation-delay:0.700s]" d="M60 22C53 15 67 9 60 1" />
      <path className="buhar [animation-delay:1.400s]" d="M70 25c-6-6 6-10 0-18" />
    </g>
  </Treat>
)

export const CakeSlice = ({ className }: Props) => (
  <Treat className={className}>
    <Plate y={97} />
    <path className="fill-sutlu-cikolata" d="M14 56h92v42H14z" />
    <path className="fill-krema" d="M14 72h92v8H14z" />
    <path className="fill-kirmizi-600" d="M24 76a3 3 0 1 1 6 0 3 3 0 0 1-6 0zM44 76a3 3 0 1 1 6 0 3 3 0 0 1-6 0zM64 76a3 3 0 1 1 6 0 3 3 0 0 1-6 0zM84 76a3 3 0 1 1 6 0 3 3 0 0 1-6 0z" />
    <path className="stroke-karamel-500" strokeWidth="2" d="M24 65h.1M40 67h.1M58 64h.1M76 67h.1M94 65h.1M30 88h.1M50 91h.1M70 87h.1M92 90h.1" />
    <path className="fill-white" d="M14 56 80 30c14 3 24 13 26 26z" />
    <path className="fill-krema" d="M14 54h92v7c0 6-9 6-9 0 0 8-11 8-11 0 0 5-9 5-9 0 0 9-12 9-12 0 0 6-10 6-10 0 0 8-11 8-11 0 0 5-9 5-9 0 0 7-11 7-11 0 0 4-10 4-10-1z" />
    <path className="fill-kirmizi-600" d="M62 30c6-6 20-5 22 3 1 7-7 14-12 16-5-3-12-12-10-19z" />
    <path className="fill-fistik-500" d="M72 29c-5 0-8-3-9-6 4-1 7 0 9 2 1-4 4-6 8-6 0 5-3 9-8 10z" />
    <path className="stroke-altin-300" strokeWidth="1.6" d="M68 35v1M74 34v1M79 37v1M71 41v1M76 42v1" />
  </Treat>
)

export const Cookies = ({ className }: Props) => (
  <Treat className={className}>
    <circle cx="80" cy="42" r="27" className="fill-altin-500" />
    <circle cx="80" cy="40" r="27" className="fill-altin-300" />
    <path className="fill-sutlu-cikolata" d="M55 30a27 27 0 0 1 51 4c-7 6-12-2-19 3-8 5-11-4-18-1-6 3-10 0-14-6z" />
    <path className="stroke-krema" strokeWidth="2.5" d="m66 24 3 3M80 19l-1 4M92 26l-3 3M78 30h3" />
    <path className="stroke-karamel-500" strokeWidth="3" d="M66 48h.1M78 54h.1M90 48h.1" />
    <circle cx="42" cy="78" r="25" className="fill-altin-500 stroke-altin-500" strokeWidth="11" strokeDasharray="0 13.09" />
    <circle cx="42" cy="75" r="25" className="fill-altin-300 stroke-altin-300" strokeWidth="11" strokeDasharray="0 13.09" />
    <circle cx="42" cy="75" r="14" className="fill-kirmizi-900" />
    <circle cx="42" cy="74" r="12.5" className="fill-kirmizi-600" />
    <path className="stroke-white/60" strokeWidth="3" d="M34 72c1-4 4-6 7-6" />
    <path className="fill-mermer-300" d="M76 98c0-11 8-19 20-19s20 8 20 19c0 8-40 8-40 0z" />
    <path className="fill-white" d="M76 95c0-11 8-18 20-18s20 7 20 18c0 8-40 8-40 0z" />
    <path className="stroke-mermer-300" strokeWidth="2" d="M96 82v13M88 85l3 9M104 85l-3 9" />
  </Treat>
)

export const Eclair = ({ className }: Props) => (
  <Treat className={className}>
    <path className="fill-karamel-500" d="M24 62h72a18 18 0 0 1 0 36H24a18 18 0 0 1 0-36z" />
    <path className="fill-krema" d="M10 72h100v6c-6 5-9-1-15 3s-9-2-15 1-9-3-15 1-9-3-15 1-9-3-15 1-9-3-15 1-8 1-10-5z" />
    <path className="fill-altin-500" d="M24 44h72a18 18 0 0 1 18 18c0 8-5 13-12 13H18C11 75 6 70 6 62a18 18 0 0 1 18-18z" />
    <path className="fill-sutlu-cikolata" d="M26 40h68c11 0 18 8 18 17 0 8-8 9-11 3-3 8-13 8-16 1-3 6-12 6-15 0-3 8-14 8-17 0-3 6-12 6-15 0-3 7-13 7-16-1-3 6-14 5-14-3 0-9 7-17 18-17z" />
    <path className="stroke-krema" strokeWidth="2.5" d="m26 54 10-9M42 55l11-10M59 55l11-10M76 55l11-10" />
  </Treat>
)

export const Pistachios = ({ className }: Props) => (
  <Treat className={className}>
    {['translate(34 70) rotate(-35)', 'translate(82 48) rotate(25)', 'translate(86 96) rotate(80)'].map((at) => (
      <g key={at} transform={at}>
        <path className="fill-karamel-500" d="M-17 0C-17-17-6-25 0-27 6-25 17-17 17 0 17 14 8 21 0 21S-17 14-17 0z" />
        <path className="fill-krema" d="M-17-2C-17-18-6-25 0-27c-8 12-10 32 0 48-9 0-17-8-17-23z" />
        <path className="fill-fistik-500" d="M1-22c8 9 10 28 1 39-9-12-8-29-1-39z" />
        <path className="stroke-fistik-700" strokeWidth="1.6" d="M2-14c2 7 2 16 0 24" />
      </g>
    ))}
  </Treat>
)

export const RicePudding = ({ className }: Props) => (
  <Treat className={className}>
    <path className="stroke-karamel-500" strokeWidth="6" d="M14 60C2 58 4 76 17 75M106 60c12-2 10 16-3 15" />
    <path className="fill-karamel-500" d="M10 50c0 34 18 54 50 54s50-20 50-54z" />
    <path className="fill-sutlu-cikolata" d="M110 50c0 34-18 54-50 54h-8c28-4 42-24 42-54z" />
    <ellipse cx="60" cy="50" rx="50" ry="17" className="fill-sutlu-cikolata" />
    <ellipse cx="60" cy="50" rx="44" ry="13" className="fill-krema" />
    <path className="fill-altin-500" d="M30 47c6-6 20-6 24-1s-10 8-16 6-10-2-8-5zM62 54c5-6 22-5 25 0s-12 7-18 5-9-2-7-5zM62 42c5-3 15-2 17 1s-9 4-13 3-6-2-4-4z" />
    <path className="fill-karamel-500" d="M35 47c4-3 12-3 14 0s-6 4-9 3-6-1-5-3zM69 54c4-3 12-2 13 0s-7 4-10 3-4-1-3-3z" />
    <path className="stroke-white/30" strokeWidth="4" d="M22 68c4 12 10 19 18 24" />
  </Treat>
)
