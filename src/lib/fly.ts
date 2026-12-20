import { useMotion } from './motion'

/** A8: küçük bir dilim, basılan düğmeden sepet simgesine süzülür. Süstür, sepetin çalışması buna bağlı değildir. */
export function flyToCart(from: DOMRect) {
  const { stopped, reduced } = useMotion.getState()
  if (stopped || reduced) return
  // Sepet düğmesi ilk üründe yeni belirdiği için bir kare beklenir
  requestAnimationFrame(() => {
    const target = [...document.querySelectorAll('[data-sepet]')].find((el) => el.getClientRects().length > 0)
    if (!target) return
    const to = target.getBoundingClientRect()
    const slice = document.createElement('div')
    slice.className = 'ucan-dilim'
    slice.ariaHidden = 'true'
    document.body.append(slice)
    const at = (r: DOMRect) => `translate(${r.left + r.width / 2 - 14}px, ${r.top + r.height / 2 - 18}px)`
    slice
      .animate([{ transform: at(from) }, { transform: `${at(to)} scale(0.5)`, opacity: 0.6 }], { duration: 600, easing: 'cubic-bezier(0.5, -0.2, 0.3, 1)' })
      .finished.finally(() => slice.remove())
      .catch(() => {})
  })
}
