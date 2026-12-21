import { useRef, type ReactNode } from 'react'
import { business } from '../data'
import { useSunrise } from '../lib/effects'
import { useDayStep } from '../lib/open-status'
import Container from './Container'

const [meydan] = business.branches

// Çizimler 120×100, tabanı y=98. Doğrudan alt öğeler sırayla çizilir (.ikon-ciz, lib/effects.ts).
const shop = (
  <>
    <path d="M40 34a20 20 0 0 1 40 0M60 8V2M41 15l-4-5M79 15l4-5M32 27l-6-2M88 27l6-2" />
    <path className="fill-altin-300" d="M33 62h25v22H33z" />
    <path className="fill-kutu-50" d="M24 54v44h72V54" />
    <path className="fill-altin-300" d="M33 64h25v20H33zM45.5 64v20" />
    <path className="fill-karamel-500" d="M66 98V64h20v34" />
    <path d="M81 82v1" />
    <path className="fill-kirmizi-600" d="M26 34h68l8 14H18z" />
    <path className="fill-kirmizi-600" d="M18 48a8.4 8 0 0 0 16.8 0zM51.6 48a8.4 8 0 0 0 16.8 0zM85.2 48a8.4 8 0 0 0 16.8 0z" />
    <path className="fill-white" d="M34.8 48a8.4 8 0 0 0 16.8 0zM68.4 48a8.4 8 0 0 0 16.8 0z" />
  </>
)
const showcase = (
  <>
    <path className="fill-kutu-50 stroke-none opacity-70" d="M48 20h24l22 22H26z" />
    <path className="fill-karamel-500" d="M60 0v8M46 20a14 12 0 0 1 28 0z" />
    <path className="fill-white" d="M14 42h92v56H14z" />
    <path d="M14 68h92M14 90h92" />
    <path className="fill-kirmizi-600" d="M24 68V56h24v12z" />
    <path className="fill-white" d="M24 56c0 6 6 6 6 1 0 7 6 7 6 0 0 6 6 6 6 0 0 5 6 5 6-1z" />
    <path className="fill-karamel-500" d="M57 68V54h16v14zM57 61h16" />
    <path className="fill-kirmizi-600" d="M65 54a3 3 0 1 1 .1 0z" />
    <path className="fill-altin-300" d="m80 60 18-6v14H80zM80 64h18" />
    <path className="fill-fistik-500" d="m24 84 7-5 7 5-7 5zM40 84l7-5 7 5-7 5zM56 84l7-5 7 5-7 5zM72 84l7-5 7 5-7 5z" />
    <path d="M88 89V76h10v13" />
  </>
)
const tea = (
  <>
    <path className="fill-kirmizi-600 stroke-none" d="M42.5 42h27c-2 5-5.5 8.5-5.5 14 0 9 11 14 11 26 0 8-6 12-14 12H51c-8 0-14-4-14-12 0-12 11-17 11-26 0-5.5-3.5-9-5.5-14z" />
    <path d="M40 30h32c1 12-8 17-8 26 0 9 11 14 11 26 0 8-6 12-14 12H51c-8 0-14-4-14-12 0-12 11-17 11-26 0-9-9-14-8-26z" />
    <path d="M22 93c10 7 58 7 68 0" />
    <path className="buhar" d="M50 22c-5-5 5-9 0-16" />
    <path className="buhar [animation-delay:1s]" d="M62 22c-5-5 5-9 0-16" />
    <path className="fill-altin-300" d="M100 72a12.5 12.5 0 1 1-.1 0z" />
    <path className="stroke-karamel-500" d="M96 80v1M104 81v1M98 89v1M106 89v1" />
  </>
)
const night = (
  <>
    <path className="fill-altin-300 lg:hidden" d="M66 6a15 15 0 1 0 14 22A17 17 0 0 1 66 6z" />
    <path className="fill-altin-300 stroke-none" d="m26 20 3 5-3 5-3-5zM98 8l3 5-3 5-3-5zM104 40l2 3.5-2 3.5-2-3.500zM40 4l2 3.500L40 11l-2-3.500z" />
    <path className="fill-karamel-500" d="M28 64v10l32 18 32-18V64" />
    <path d="M28 69l32 18 32-18M60 82v10" />
    <path className="fill-altin-500" d="M60 46 92 64 60 82 28 64z" />
    <path className="fill-fistik-500 stroke-none" d="m60 55 16 9-16 9-16-9z" />
    <path d="M12 88c14 13 82 13 96 0" />
  </>
)

/** Sıra lib/open-status.ts dayStep ile aynıdır */
const steps: { time: string; title: string; text: string; ink: string; art: ReactNode }[] = [
  { time: meydan.hours.opens, title: 'Meydan uyanır', text: `${meydan.name} şubemiz günün ilk müşterisine kapısını açar.`, ink: 'text-granit-900', art: shop },
  { time: business.hours.opens, title: 'Vitrin ışıklanır', text: 'Merkezde raflarda yaş pastalar, tezgâhta tepsi tepsi baklava sizi bekler.', ink: 'text-granit-900', art: showcase },
  { time: 'Gün boyu', title: 'Çayı da koyarız', text: 'Ayaküstü uğrayana bile bir çay, yanına küçük bir ikram.', ink: 'text-kutu-50', art: tea },
  { time: business.hours.closes, title: 'Son dilim', text: `${business.hours.closes === '00:00' ? 'Gece yarısı ışıkları' : 'Işıkları'} kapatırız. Ertesi gün yine buradayız.`, ink: 'text-altin-300', art: night },
]

/** Bizde bir gün: gün doğumundan geceye akan gökyüzü. Bilgisayarda yatay, telefonda ve tablette dikey. */
export default function DayTimeline() {
  const sky = useRef<SVGSVGElement>(null)
  useSunrise(sky)
  const now = useDayStep()
  return (
    <section aria-labelledby="gun" className="py-bolum">
      <Container>
        <p className="belir ust-etiket mb-3 text-granit-700">Gün boyu</p>
        <h2 id="gun" className="belir text-h2 font-zarif">Bizde bir gün</h2>
        <p className="mt-3 text-lg">Sabahın ilk ışığından gece yarısına.</p>
        <div className="relative mt-10">
          <div aria-hidden className="gokyuzu absolute inset-y-0 left-0 w-30 overflow-hidden rounded-card sm:w-44 lg:inset-x-0 lg:bottom-auto lg:h-88 lg:w-full">
            <svg ref={sky} viewBox="0 0 1088 352" preserveAspectRatio="xMidYMid slice" className="hidden size-full lg:block">
              <path className="stroke-granit-900/35" d="M136 250Q480-60 952 84" fill="none" strokeWidth="2" strokeDasharray="1 9" strokeLinecap="round" />
              <g data-gunes className="opacity-0">
                <circle r="42" className="fill-white/30" />
                <circle r="32" className="fill-white/40" />
                <circle r="23" className="fill-krema" />
              </g>
              <path data-hilal className="fill-altin-300" transform="translate(952 84)" d="M2-26a26 26 0 1 0 24 38A30 30 0 0 1 2-26z" />
            </svg>
            <div className="absolute inset-x-0 bottom-0 hidden h-11 border-t-2 border-altin-500 bg-granit-900 lg:block" />
          </div>
          <ol className="relative lg:grid lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="belir grid min-h-44 grid-cols-[7.5rem_1fr] items-center gap-x-5 sm:min-h-56 sm:grid-cols-[11rem_1fr] sm:gap-x-10 lg:block">
                <div className={`flex justify-center lg:h-88 lg:items-end lg:pb-11 ${s.ink}`}>
                  <svg viewBox="0 0 120 100" aria-hidden className="ikon-ciz w-24 overflow-visible sm:w-32 lg:w-44" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    {s.art}
                  </svg>
                </div>
                <div className="py-4 lg:px-5 lg:pt-7 lg:pb-0">
                  <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-serif text-ara font-zarif">
                    {s.time}
                    {now === i && <span className="rounded-full bg-granit-900 px-3 py-1 font-sans text-sm text-altin-300">Şu an</span>}
                  </p>
                  <h3 className="mt-2 text-xl font-zarif">{s.title}</h3>
                  <p className="mt-1 text-lg">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  )
}
