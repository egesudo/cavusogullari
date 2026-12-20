import type { ReactNode } from 'react'
import { business } from '../data'

/** Kenarı tırtıklı kurabiye: merkezin çevresinde 12 yay */
const scallop = Array.from({ length: 12 }, (_, i) => {
  const at = (k: number) => [24 + 15 * Math.cos((k * Math.PI) / 6), 24 + 15 * Math.sin((k * Math.PI) / 6)].map((n) => n.toFixed(1)).join(' ')
  return `${i ? '' : `M${at(0)}`}A4.4 4.4 0 0 1 ${at(i + 1)}`
}).join('')

/** Altın çizgi (c) kalemle çizilir gibi belirir, renk lekesi (r) ardından gelir. Her çizim 48×48. */
const c = (d: string) => <path className="acilis-cizgi" pathLength="1" d={d} />
const r = (tone: string, d: string) => <path className={`acilis-renk ${tone}`} d={d} />
const red = 'fill-kirmizi-600'
const green = 'fill-fistik-500'
const caramel = 'fill-karamel-500'

const drawings: Record<string, ReactNode> = {
  pasta: (
    <>
      {r(red, 'M20.5 9.5a4 4 0 1 1 8 0c0 2.5-2 5-4 6-2-1-4-3.5-4-6Z')}
      {c('M5 23 33 13.5c5 .8 9 4.5 10 9.5ZM5 23v16h38V23')}
      {c('M5 31h38M5 23c1.5 4.5 5 4.5 6.3 0 1.3 4.5 5 4.5 6.4 0 1.3 6 5 6 6.3 0 1.3 4.5 5 4.5 6.4 0 1.3 5 5 5 6.3 0 1.3 4 5 4 6.3 0')}
    </>
  ),
  cay: (
    <>
      {r(caramel, 'M18.3 15h11.4c-.8 1.6-2.2 3-2.2 5 0 4 4.5 6 4.5 11 0 4.5-3 7-7 7h-2c-4 0-7-2.5-7-7 0-5 4.5-7 4.5-11 0-2-1.4-3.4-2.2-5Z')}
      {c('M17 9h14c.5 5-3.5 7-3.5 11 0 4 4.5 6 4.5 11 0 4.5-3 7-7 7h-2c-4 0-7-2.5-7-7 0-5 4.5-7 4.5-11 0-4-4-6-3.5-11Z')}
      {c('M8 40.5c5 3.5 27 3.5 32 0M21.5 5.5c-1.5-1.7 1.5-2.8 0-4.5M26.5 5.5c-1.5-1.7 1.5-2.8 0-4.5')}
    </>
  ),
  baklava: (
    <>
      {c('M24 8 43 19 24 30 5 19Z')}
      {c('M5 19v10l19 11 19-11V19M24 30v10M5 24l19 11 19-11')}
      {r(green, 'M24 14.5 32 19l-8 4.5L16 19Z')}
    </>
  ),
  kurabiye: (
    <>
      {c(scallop)}
      {r(red, 'M24 17.5a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13Z')}
      {c('M24 16a8 8 0 1 1 0 16 8 8 0 0 1 0-16Z')}
    </>
  ),
  ekler: (
    <>
      {c('M12 17h24a8 8 0 0 1 0 16H12a8 8 0 0 1 0-16Z')}
      {r(caramel, 'M5 23.5C5.8 19.8 8.5 18 12 18h24c3.5 0 6.2 1.8 7 5.5-3.2 4.5-6.3 4.5-9.5 0-3.2 4.5-6.3 4.5-9.5 0-3.2 4.5-6.3 4.5-9.5 0-3.2 4.5-6.3 4.5-9.5 0Z')}
      {c('M4.5 24c3.3 4.5 6.6 4.5 9.8 0 3.2 4.5 6.5 4.5 9.7 0 3.2 4.5 6.5 4.5 9.7 0 3.2 4.5 6.5 4.5 9.8 0')}
    </>
  ),
  sutlac: (
    <>
      {r(caramel, 'M15 19.5c2-2 6-1.8 7 0s-5 2.5-7 0ZM25 21.5c2-2.5 8-2 8.5-.3s-6.5 2.3-8.5.3ZM24 17.2c1.5-1 4.5-.8 5 .2s-4 1-5-.2Z')}
      {c('M24 14c10 0 17 2.5 17 6s-7 6-17 6-17-2.5-17-6 7-6 17-6Z')}
      {c('M7 20c0 11 5 18 17 18s17-7 17-18M7.5 25c-5-1.5-5.5 5 1.5 5.5M40.5 25c5-1.5 5.5 5-1.5 5.5')}
    </>
  ),
  fistik: (
    <>
      {r(green, 'M27 8.5c5 9 4 22-5 31-4-9-2-22 5-31Z')}
      {c('M27 8c9 5 11 15 7 23-3 6-7 8.5-12 9-5-2.5-8-7-8-13C14 18 19 11 27 8Z')}
      {c('M27 8c-7 9-9 23-5 32 9-9 10-23 5-32Z')}
    </>
  ),
  bugday: (
    <>
      {c('M24 45V13M24 13c-3.5-3-3.5-7 0-10 3.5 3 3.5 7 0 10Z')}
      {c('M24 22c-5.5.3-8.5-2.5-9-8 5.5-.2 8.7 2.5 9 8ZM24 22c5.5.3 8.5-2.5 9-8-5.5-.2-8.7 2.5-9 8Z')}
      {c('M24 32c-5.5.3-8.5-2.5-9-8 5.5-.2 8.7 2.5 9 8ZM24 32c5.5.3 8.5-2.5 9-8-5.5-.2-8.7 2.5-9 8Z')}
    </>
  ),
}

/** Merkezden r uzakta, tepeden başlayarak k/n'inci nokta */
const spot = (radius: number, k: number, n: number) => {
  const a = (k / n) * 2 * Math.PI - Math.PI / 2
  return [300 + radius * Math.cos(a), 300 + radius * Math.sin(a)].map((v) => v.toFixed(1)).join(' ')
}

/**
 * Açılış ekranı: ziyaret başına bir kez, yalnızca ana sayfada. Kararı ilk kareden önce public/acilis.js verir ve
 * <html data-acilis> yazar; yazmazsa bu öğe hiç görünmez. Süresi ve hareketi CSS'tedir, JS gecikse de takılı kalmaz.
 * Süs öğesidir: ekran okuyucu atlar, sayfa altında hazırdır.
 */
export default function Splash() {
  const [first, ...rest] = business.name.split(' ')
  return (
    <div aria-hidden className="acilis">
      <div className="acilis-kenar" />
      <div className="acilis-zemin">
        <div className="dilim-desen absolute inset-0 text-altin-500 opacity-10" />
        <div className="acilis-ic">
          <div className="acilis-halka">
            <svg viewBox="0 0 600 600" className="size-full" fill="none" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round">
              <g className="acilis-boncuk" fill="currentColor" stroke="none">
                {Array.from({ length: 32 }, (_, k) => <path key={k} d="M0-6 4.5 0 0 6-4.5 0Z" transform={`translate(${spot(162, k, 32)}) rotate(${(k * 360) / 32})`} />)}
              </g>
              <circle className="acilis-cizgi" pathLength="1" cx="300" cy="300" r="146" strokeWidth="2" transform="rotate(-90 300 300)" />
              {Object.entries(drawings).map(([name, art], k, all) => (
                <g key={name} transform={`translate(${spot(238, k, all.length)}) scale(2.35) translate(-24 -24)`}>
                  <g className="acilis-oge">{art}</g>
                </g>
              ))}
            </svg>
            <div className="acilis-madalyon"><div className="acilis-logo" /></div>
          </div>
          <p className="acilis-ad">
            <span className="block text-4xl leading-tight font-semibold sm:text-6xl">{first}</span>
            <span className="mt-1 block text-base font-light tracking-[0.42em] text-mermer-100 sm:text-xl">{rest.join(' ').toLocaleUpperCase('tr')}</span>
          </p>
        </div>
      </div>
    </div>
  )
}
