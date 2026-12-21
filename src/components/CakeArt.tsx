import { useId, useRef } from 'react'
import { occasions } from '../data'
import { useCakeBuild } from '../lib/effects'

/** Süs: occasions.json → toppers, günlerle aynı sırada */
type Topper = 'mum' | 'yuzuk' | 'kurdele' | 'kalp' | 'cilek'

interface Props {
  occasion: string
  /** 1–3 kat */
  tiers: number
  inscription: string
  className?: string
}

// Katlar alttan üste: genişlik, yükseklik, sos rengi (çikolata, çilek, çikolata)
const TIERS = [
  { w: 290, h: 118, glaze: 'var(--cikolata)' },
  { w: 220, h: 84, glaze: 'var(--kirmizi-600)' },
  { w: 156, h: 72, glaze: 'var(--cikolata)' },
]
const PLATE = 372
const CX = 200
/** Damla en çok bu kadar iner; yazı bunun altından başlar */
const DRIP = 6 + 30 * 1.1

/** Üstten akan sos: yuvarlak damlalar, uzunlukları sırayla değişir */
function drip(x: number, y: number, w: number) {
  const step = 24
  const drops = [10, 24, 14, 30, 12, 20, 16]
  let d = `M${x} ${y - 2}L${x} ${y + 6}`
  for (let i = 0, cx = x; cx + step <= x + w; i++, cx += step) {
    d += `L${cx} ${y + 6}C${cx + 2} ${y + 6 + drops[i % 7] * 1.1} ${cx + step - 2} ${y + 6 + drops[i % 7] * 1.1} ${cx + step} ${y + 6}`
  }
  return `${d}L${x + w} ${y + 6}L${x + w} ${y - 2}Z`
}

/** Yazıyı en çok iki satıra böler, en uzun satıra göre küçültür */
function lines(text: string) {
  const t = text.trim().replace(/\s+/g, ' ')
  if (t.length <= 20) return [t]
  const middle = t.length / 2
  const spaces = [...t.matchAll(/ /g)].map((m) => m.index!)
  if (!spaces.length) return [t]
  const at = spaces.reduce((best, s) => (Math.abs(s - middle) < Math.abs(best - middle) ? s : best))
  return [t.slice(0, at), t.slice(at + 1)]
}

const heart = (x: number, y: number, s: number, fill: string) => (
  <path d={`M${x} ${y + 12 * s}C${x} ${y - 4 * s} ${x + 22 * s} ${y - 4 * s} ${x + 22 * s} ${y + 10 * s}C${x + 22 * s} ${y - 4 * s} ${x + 44 * s} ${y - 4 * s} ${x + 44 * s} ${y + 12 * s}C${x + 44 * s} ${y + 28 * s} ${x + 22 * s} ${y + 36 * s} ${x + 22 * s} ${y + 44 * s}C${x + 22 * s} ${y + 36 * s} ${x} ${y + 28 * s} ${x} ${y + 12 * s}Z`} fill={fill} />
)

function TopperArt({ kind, y }: { kind: Topper; y: number }) {
  switch (kind) {
    case 'mum':
      return (
        <>
          {[-34, 0, 34].map((dx, i) => (
            <g key={dx}>
              <rect x={CX + dx - 5} y={y - 58 + (i === 1 ? -8 : 0)} width="10" height={52 + (i === 1 ? 8 : 0)} rx="3" fill="var(--beyaz)" />
              {[14, 30, 46].map((s) => <rect key={s} x={CX + dx - 5} y={y - 58 + s - (i === 1 ? 8 : 0)} width="10" height="5" fill="var(--kirmizi-600)" />)}
              <g className="alev">
                <path d={`M${CX + dx} ${y - 62 - (i === 1 ? 8 : 0)}q10 -12 0 -28q-10 16 0 28z`} fill="var(--altin-300)" />
                <path d={`M${CX + dx} ${y - 63 - (i === 1 ? 8 : 0)}q5 -6 0 -14q-5 8 0 14z`} fill="var(--karamel-500)" />
              </g>
            </g>
          ))}
        </>
      )
    case 'yuzuk':
      return (
        <>
          {heart(CX - 58, y - 52, 1, 'var(--kirmizi-600)')}
          <circle cx={CX + 30} cy={y - 26} r="17" fill="none" stroke="var(--altin-500)" strokeWidth="7" />
          <path d={`M${CX + 30} ${y - 62}l10 10l-10 10l-10 -10z`} fill="var(--beyaz)" stroke="var(--altin-500)" strokeWidth="2" />
        </>
      )
    case 'kurdele':
      return (
        <>
          {[-52, 52].map((dx) => (
            <g key={dx}>
              <ellipse cx={CX + dx - 10} cy={y - 6} rx="10" ry="5" fill="var(--fistik-500)" />
              {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={CX + dx + 9 * Math.cos((a * Math.PI) / 180)} cy={y - 14 + 9 * Math.sin((a * Math.PI) / 180)} r="7" fill="var(--beyaz)" />)}
              <circle cx={CX + dx} cy={y - 14} r="5" fill="var(--altin-300)" />
            </g>
          ))}
          <path d={`M${CX} ${y - 30}C${CX - 18} ${y - 58} ${CX - 44} ${y - 44} ${CX - 30} ${y - 26}C${CX - 22} ${y - 16} ${CX - 8} ${y - 24} ${CX} ${y - 30}Z`} fill="var(--altin-500)" />
          <path d={`M${CX} ${y - 30}C${CX + 18} ${y - 58} ${CX + 44} ${y - 44} ${CX + 30} ${y - 26}C${CX + 22} ${y - 16} ${CX + 8} ${y - 24} ${CX} ${y - 30}Z`} fill="var(--altin-500)" />
          <path d={`M${CX - 4} ${y - 28}l-14 26h8zM${CX + 4} ${y - 28}l14 26h-8z`} fill="var(--altin-500)" />
          <circle cx={CX} cy={y - 30} r="7" fill="var(--altin-300)" />
        </>
      )
    case 'kalp':
      return (
        <>
          {heart(CX - 44, y - 56, 1, 'var(--kirmizi-600)')}
          {heart(CX - 2, y - 46, 0.8, 'var(--altin-500)')}
        </>
      )
    case 'cilek':
      return (
        <>
          {[-40, 0, 40].map((dx, i) => {
            const top = y - 34 - (i === 1 ? 8 : 0)
            return (
              <g key={dx}>
                <path d={`M${CX + dx - 15} ${top}C${CX + dx - 17} ${top + 18} ${CX + dx - 4} ${top + 32} ${CX + dx} ${top + 34}C${CX + dx + 4} ${top + 32} ${CX + dx + 17} ${top + 18} ${CX + dx + 15} ${top}C${CX + dx + 8} ${top - 5} ${CX + dx - 8} ${top - 5} ${CX + dx - 15} ${top}Z`} fill="var(--kirmizi-600)" />
                <path d={`M${CX + dx - 12} ${top - 2}l6 -8l6 6l6 -6l6 8z`} fill="var(--fistik-500)" />
                {[[-6, 8], [5, 10], [-1, 18], [7, 20], [-7, 20]].map(([sx, sy]) => <circle key={`${sx}${sy}`} cx={CX + dx + sx} cy={top + sy} r="1.4" fill="var(--altin-300)" />)}
              </g>
            )
          })}
        </>
      )
  }
}

/**
 * Seçimlere göre değişen özel gün pastası çizimi: gün süsü, kat sayısı ve krema yazı. Ürün fotoğrafı değildir.
 * Ekrana girince kat kat kurulur (index.css "Canlı pasta"); hareket kapalıysa bitmiş hâliyle durur.
 */
export default function CakeArt({ occasion, tiers, inscription, className = '' }: Props) {
  const svg = useRef<SVGSVGElement>(null)
  useCakeBuild(svg)
  // Sayfada iki çizim olabilir (telefon ve geniş ekran): degrade kimlikleri çakışmasın
  const g = `pasta${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  const shade = `url(#${g}-golge)`
  const gold = `url(#${g}-altin)`
  const day = Math.max(0, occasions.occasions.indexOf(occasion))
  const topper = occasions.toppers[day] as Topper
  const stack = TIERS.slice(0, Math.min(3, Math.max(1, tiers)))
  // Her kat alttakinin üst yüzüne 6 birim gömülü oturur
  const placed = stack.reduce<((typeof TIERS)[number] & { top: number; bottom: number })[]>((all, t) => {
    const bottom = all.length ? all.at(-1)!.top + 6 : PLATE
    return [...all, { ...t, top: bottom - t.h, bottom }]
  }, [])
  const surface = placed.at(-1)!.top
  const text = lines(inscription)
  const empty = !inscription.trim()
  const shown = empty ? [occasions.samples[day]] : text
  const longest = Math.max(...shown.map((l) => l.length))
  // Yazı alt katın sosla üst kenar süsü arasındaki boşluğa sığar: genişliğe ve satır sayısına göre küçülür
  const base = placed[0]
  const room = base.bottom - 14 - (base.top + DRIP + 6)
  const size = Math.max(14, Math.min(30, 480 / Math.max(longest, 1), room / (shown.length * 1.12)))
  const middle = base.top + DRIP + 6 + room / 2
  const occasionName = occasion === occasions.occasions.at(-1) ? 'özel gün' : occasion.toLocaleLowerCase('tr')

  return (
    <svg ref={svg} viewBox="0 0 400 440" role="img" aria-label={`${stack.length} katlı ${occasionName} pastası çizimi${empty ? '' : `, üzerinde “${inscription.trim()}” yazıyor`}`} className={`pasta-sahne ${className}`}>
      {/* Kat azken pasta aşağıda kalmasın: bütün sahne kat sayısına göre ortaya kayar (index.css .yigin-*) */}
      <defs>
        {/* Silindir ışığı: kenarlar koyu, sol-ortada parlak şerit */}
        <linearGradient id={`${g}-golge`}>
          <stop offset="0" stopColor="var(--sutlu-cikolata)" stopOpacity="0.32" />
          <stop offset="0.2" stopColor="var(--sutlu-cikolata)" stopOpacity="0.04" />
          <stop offset="0.36" stopColor="var(--beyaz)" stopOpacity="0.6" />
          <stop offset="0.52" stopColor="var(--beyaz)" stopOpacity="0" />
          <stop offset="0.8" stopColor="var(--sutlu-cikolata)" stopOpacity="0.1" />
          <stop offset="1" stopColor="var(--sutlu-cikolata)" stopOpacity="0.38" />
        </linearGradient>
        <linearGradient id={`${g}-altin`}>
          <stop offset="0" stopColor="var(--altin-500)" />
          <stop offset="0.4" stopColor="var(--altin-300)" />
          <stop offset="0.55" stopColor="var(--altin-300)" />
          <stop offset="1" stopColor="var(--altin-500)" />
        </linearGradient>
      </defs>
      <g className={`yigin yigin-${stack.length}`}>
      {/* Altın stand */}
      <ellipse cx={CX} cy="428" rx="70" ry="9" fill="var(--altin-500)" />
      <path d={`M${CX - 16} ${PLATE + 14}C${CX - 10} 400 ${CX - 14} 416 ${CX - 54} 426H${CX + 54}C${CX + 14} 416 ${CX + 10} 400 ${CX + 16} ${PLATE + 14}Z`} fill={gold} />
      <ellipse cx={CX} cy={PLATE + 8} rx="178" ry="24" fill={gold} />
      <ellipse cx={CX} cy={PLATE + 2} rx="172" ry="20" fill="var(--altin-300)" />

      {placed.map((t, i) => {
        const x = CX - t.w / 2
        return (
          <g key={i} className={`kat kat-${i}`}>
            <ellipse cx={CX} cy={t.bottom} rx={t.w / 2} ry="14" fill="var(--krema)" />
            <rect x={x} y={t.top} width={t.w} height={t.bottom - t.top} fill="var(--krema)" />
            <ellipse cx={CX} cy={t.bottom} rx={t.w / 2} ry="14" fill={shade} />
            <rect x={x} y={t.top} width={t.w} height={t.bottom - t.top} fill={shade} />
            <path className="damla" d={drip(x, t.top, t.w)} fill={t.glaze} />
            <ellipse cx={CX} cy={t.top} rx={t.w / 2} ry="14" fill={t.glaze} />
            <ellipse cx={CX} cy={t.top - 2} rx={t.w / 2 - 8} ry="9" fill="none" stroke="var(--beyaz)" strokeOpacity="0.25" strokeWidth="2" />
            {Array.from({ length: Math.floor(t.w / 22) }, (_, k) => <circle key={k} cx={x + 11 + k * 22} cy={t.bottom - 4} r="4" fill="var(--altin-500)" />)}
          </g>
        )
      })}

      <g key={topper} className="susleme">
        <TopperArt kind={topper} y={surface} />
      </g>

      {/* Krema yazı: her harf yeni yazılınca belirir */}
      <text x={CX} textAnchor="middle" fontSize={size} className={`krema-yazi ${empty ? 'krema-yazi-bos' : ''}`}>
        {shown.map((line, n) => (
          <tspan key={n} x={CX} y={middle + (n - (shown.length - 1) / 2) * size * 1.12 + size * 0.35}>
            {[...line].map((ch, k) => <tspan key={k} className="harf">{ch}</tspan>)}
          </tspan>
        ))}
      </text>
      </g>
    </svg>
  )
}
