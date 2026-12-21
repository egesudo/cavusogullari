import { useEffect, useRef, type RefObject } from 'react'
import { useLocation } from 'react-router-dom'
import { inView, scroll, spring } from 'motion'
import { animate as motionAnimate } from 'motion/mini'
import { canMove, useMotionOk } from './motion'

// Motion'ın küçük çekirdeği (motion/mini) kullanılır: tarayıcının kendi animasyon motoru, React paketi yok.
// Hiçbir efekt içeriği taşımaz: JS çalışmazsa, hareket kapalıysa her şey yerinde ve görünür durur.

/** Hamur gibi yumuşak: hafifçe esner, çabuk oturur */
const soft = (duration = 0.7, bounce = 0.2) => ({ type: spring, duration, bounce })

type Args = Parameters<typeof motionAnimate>

/**
 * Motion, ekranda çizilmeyen öğede (ör. bilgisayarda gizli mobil çubuk) hata fırlatır. Süs bir hareket sayfayı bozamaz:
 * gizli öğe atlanır, yarıda kalan hareketin hatası yutulur. Hareket yoksa null döner.
 */
function animate(el: Element, keyframes: Args[1], options?: Args[2]) {
  if (el.getClientRects().length === 0) return null
  try {
    return motionAnimate(el, keyframes, options)
  } catch {
    return null
  }
}

/** Değer değişince çalışır, ilk açılışta çalışmaz */
export function useOnChange<T>(value: T, run: (before: T) => void) {
  const last = useRef(value)
  useEffect(() => {
    const before = last.current
    if (before === value) return
    last.current = value
    if (canMove()) run(before)
  })
}

/** Simge, rozet: küçükten yerine oturur */
export const pop = (el: Element | null) => void (el && canMove() && animate(el, { transform: ['scale(0.4)', 'scale(1)'] }, soft(0.5, 0.5)))

/** A7 fiyat: artınca alttan, azalınca üstten gelir */
export function slideIn(el: Element | null, from: number) {
  if (!el) return
  animate(el, { transform: [`translateY(${from}px)`, 'translateY(0px)'] }, soft(0.45))
  animate(el, { opacity: [0.2, 1] }, { duration: 0.2 })
}

/** Mobil sepet çubuğu ilk üründe alttan yükselir */
export const riseIn = (el: Element | null) => void (el && canMove() && animate(el, { transform: ['translateY(100%)', 'translateY(0%)'] }, soft(0.55, 0.15)))

/** Seçili boy: koyu zemin eski seçenekten yenisine kayar */
export function slideFrom(pill: HTMLElement, from: DOMRect) {
  const to = pill.getBoundingClientRect()
  animate(
    pill,
    { transform: [`translate(${from.left - to.left}px, ${from.top - to.top}px) scaleX(${from.width / to.width})`, 'translate(0px, 0px) scaleX(1)'] },
    soft(0.4, 0.15),
  )
}

/** Sepetten çıkan satır kapanır. Bitince çözülür; hareket yarıda kalsa da satır en geç 0,4 saniyede sepetten çıkar. */
export async function collapse(el: HTMLElement | null) {
  if (!el || !canMove()) return
  el.style.overflow = 'hidden'
  const closing = animate(el, { height: [`${el.offsetHeight}px`, '0px'], paddingTop: '0px', paddingBottom: '0px', opacity: 0 }, { duration: 0.22, ease: 'easeOut' })
  await Promise.race([closing, new Promise((resolve) => setTimeout(resolve, 400))])
}

/** A8: bir baklava dilimi düğmeden sepete yay çizerek gider, sepet hafifçe zıplar. */
export function flyToCart(from: DOMRect) {
  if (!canMove()) return
  // Sepet düğmesi ilk üründe yeni belirdiği için bir kare beklenir
  requestAnimationFrame(() => {
    const target = [...document.querySelectorAll('[data-sepet]')].find((el) => el.getClientRects().length > 0)
    if (!target) return
    const to = target.getBoundingClientRect()
    const slice = document.createElement('div')
    slice.className = 'ucan-dilim'
    slice.ariaHidden = 'true'
    document.body.append(slice)
    const x = (r: DOMRect) => r.left + r.width / 2 - 14
    const y = (r: DOMRect) => r.top + r.height / 2 - 18
    const top = Math.max(8, Math.min(y(from), y(to)) - 70)
    animate(
      slice,
      {
        transform: [
          `translate(${x(from)}px, ${y(from)}px) rotate(0deg) scale(0.6)`,
          `translate(${(x(from) + x(to)) / 2}px, ${top}px) rotate(90deg) scale(1.1)`,
          `translate(${x(to)}px, ${y(to)}px) rotate(180deg) scale(0.4)`,
        ],
      },
      { duration: 0.75, ease: ['easeOut', 'easeIn'] },
    )?.then(() => {
      slice.remove()
      animate(target, { transform: ['scale(1.14)', 'scale(1)'] }, soft(0.5, 0.5))
    })
  })
}

/** A4, A5: kaydırdıkça tabela bir tekerlek gibi döner, fotoğraf biraz geriden gelir. Yalnızca fareli geniş ekranda. */
export function useHeroScroll(section: RefObject<HTMLElement | null>, photo: RefObject<HTMLElement | null>, badge: RefObject<HTMLElement | null>) {
  const ok = useMotionOk()
  useEffect(() => {
    if (!ok || !matchMedia('(min-width: 48rem) and (hover: hover)').matches) return
    const photoEl = photo.current!
    const badgeEl = badge.current!
    const stop = scroll(
      (p: number) => {
        photoEl.style.transform = `translateY(${p * 48}px)`
        badgeEl.style.transform = `rotate(${p * 160}deg)`
      },
      { target: section.current!, offset: ['start start', 'end start'] },
    )
    return () => {
      stop()
      photoEl.style.transform = badgeEl.style.transform = ''
    }
  }, [ok, section, photo, badge])
}

/**
 * A18 gökyüzü (DayTimeline.tsx): güneş yay boyunca ilerler, gecede hilale döner. Kendi hâlinde hilal yerindedir, güneş gizlidir.
 * Telefonda yay çizilmez, hareket de olmaz.
 */
export function useSunrise(sky: RefObject<SVGSVGElement | null>) {
  const ok = useMotionOk()
  useEffect(() => {
    const svg = sky.current!
    if (!ok || svg.getBoundingClientRect().top < innerHeight) return
    const [sun, moon] = [svg.querySelector<SVGElement>('[data-gunes]')!, svg.querySelector<SVGElement>('[data-hilal]')!]
    const arc = svg.querySelector('path')!
    const running: ReturnType<typeof animate>[] = []
    const stop = inView(svg, () => {
      const length = arc.getTotalLength()
      const path = Array.from({ length: 25 }, (_, i) => arc.getPointAtLength((length * i) / 24)).map((p) => `translate(${p.x}px, ${p.y}px)`)
      const trip = { duration: 4.5, delay: 0.3 }
      running.push(
        animate(sun, { transform: path }, { ...trip, ease: 'easeInOut' }),
        animate(sun, { opacity: [0, 1, 1, 0] }, { ...trip, times: [0, 0.08, 0.82, 1] }),
        animate(moon, { opacity: [0, 0, 1] }, { ...trip, times: [0, 0.82, 1] }),
      )
    }, { amount: 0.5 })
    return () => {
      stop()
      for (const a of running) a?.cancel()
      sun.style.opacity = sun.style.transform = moon.style.opacity = ''
    }
  }, [ok, sky])
}

/**
 * A21 canlı pasta: ekranın altındaysa gizlenir, ekrana girince kat kat kurulur (index.css). Görünürdeyse hiç gizlenmez.
 * "hazir": kurulum bitti, sonradan eklenen kat ve süs beklemeden gelir.
 */
export function useCakeBuild(svg: RefObject<SVGSVGElement | null>) {
  const ok = useMotionOk()
  useEffect(() => {
    const el = svg.current!
    if (!ok) return
    if (el.getBoundingClientRect().top < innerHeight) {
      el.setAttribute('data-kur', 'hazir')
      return () => el.removeAttribute('data-kur')
    }
    el.setAttribute('data-kur', 'bekle')
    let timer = 0
    const stop = inView(el, () => {
      if (el.getAttribute('data-kur') !== 'bekle') return
      el.setAttribute('data-kur', 'kur')
      timer = window.setTimeout(() => el.setAttribute('data-kur', 'hazir'), 1600)
    }, { amount: 0.35 })
    return () => {
      stop()
      clearTimeout(timer)
      el.removeAttribute('data-kur')
    }
  }, [ok, svg])
}

/**
 * A15 bölüm girişi: ".belir" öğeleri ekrana girince yükselir, yan yana olanlar sırayla gelir. İçlerindeki dilim rakamı
 * kabarır, ".ikon-ciz" ikonları çizilir. Yalnızca ekranın altında kalan öğe gizlenir, görünen içerik hiç kaybolmaz.
 */
export function useReveals() {
  const { pathname } = useLocation()
  const ok = useMotionOk()
  useEffect(() => {
    if (!ok) return
    const running: { cancel: () => void }[] = []
    const play = (...args: Parameters<typeof animate>) => {
      const a = animate(...args)
      if (a) running.push(a)
      return a
    }
    const waiting = [...document.querySelectorAll<HTMLElement>('main .belir')].filter((el) => el.getBoundingClientRect().top > innerHeight)
    for (const el of waiting) el.style.opacity = '0'

    const show = (el: HTMLElement) => {
      // Fotoğraf baskısı (Gallery.tsx) yukarıdan tezgâha bırakılır, diğerleri yükselir
      const print = el.classList.contains('baski')
      const delay = [...el.parentElement!.children].filter((s) => s.classList.contains('belir')).indexOf(el) * (print ? 0.14 : 0.09)
      play(el, { transform: print ? ['translateY(-48px) scale(1.2)', 'translateY(0px) scale(1)'] : ['translateY(28px)', 'translateY(0px)'] }, { ...soft(0.8), delay })
      // Hareket başlayamazsa içerik gizli kalmasın
      if (!play(el, { opacity: [0, 1] }, { duration: 0.45, delay })) el.style.opacity = ''
      const slice = el.querySelector('.dilim-rakam')
      if (slice) play(slice, { transform: ['scale(0.5) rotate(-45deg)', 'scale(1) rotate(0deg)'] }, { ...soft(0.8, 0.4), delay: delay + 0.1 })
      el.querySelectorAll<SVGElement>('.ikon-ciz > *').forEach((line, i) => {
        line.setAttribute('pathLength', '1')
        line.style.strokeDasharray = '1'
        play(line, { strokeDashoffset: [1, 0] }, { duration: 0.7, delay: delay + 0.2 + i * 0.07, ease: 'easeInOut' })?.then(() => undraw(line))
      })
    }
    const undraw = (line: SVGElement) => {
      line.removeAttribute('pathLength')
      line.style.strokeDasharray = line.style.strokeDashoffset = ''
    }
    const stops = [
      waiting.length > 0 && inView(waiting, (el) => show(el as HTMLElement), { margin: '0px 0px -8% 0px' }),
      // A12: tabela, asıldığı çividen bir kez sallanır
      document.querySelector('main .tabela') &&
        inView('main .tabela', (el) => {
          play(el, { transform: ['rotate(-8deg)', 'rotate(5deg)', 'rotate(-3deg)', 'rotate(1deg)', 'rotate(0deg)'] }, { duration: 2.2, ease: 'easeInOut' })
        }, { amount: 0.8 }),
    ]
    return () => {
      for (const stop of stops) if (stop) stop()
      for (const a of running) a.cancel()
      for (const el of waiting) {
        el.style.opacity = el.style.transform = ''
        el.querySelectorAll<SVGElement>('.ikon-ciz > *').forEach(undraw)
      }
    }
  }, [pathname, ok])
}
