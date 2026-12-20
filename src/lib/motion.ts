import { create } from 'zustand'

const KEY = 'hareket'

interface MotionState {
  /** Ziyaretçi footer'daki anahtarla durdurdu */
  stopped: boolean
  /** Cihazda "hareketi azalt" açık. Tarayıcı söyleyene kadar açık varsayılır. */
  reduced: boolean
}
export const useMotion = create<MotionState>(() => ({ stopped: false, reduced: true }))
/** Olay anında sorulur, bileşende useMotionOk kullanılır */
export const canMove = () => {
  const { stopped, reduced } = useMotion.getState()
  return !stopped && !reduced
}
export const useMotionOk = () => useMotion((s) => !s.stopped && !s.reduced)

const apply = (stopped: boolean) => {
  document.documentElement.dataset.hareket = stopped ? 'kapali' : 'acik'
  useMotion.setState({ stopped })
}

export function setStopped(stopped: boolean) {
  apply(stopped)
  try {
    localStorage.setItem(KEY, stopped ? 'kapali' : 'acik')
  } catch {
    // Depolama kapalıysa tercih yalnızca bu ziyarette geçerli olur.
  }
}

export function watchMotion() {
  let saved: string | null = null
  try {
    saved = localStorage.getItem(KEY)
  } catch {
    // Depolama kapalı
  }
  apply(saved === 'kapali')
  const query = matchMedia('(prefers-reduced-motion: reduce)')
  const update = () => useMotion.setState({ reduced: query.matches })
  update()
  query.addEventListener('change', update)
  return () => query.removeEventListener('change', update)
}

/** Pencerenin kapanış geçişi bitince çalışır. Geçiş yoksa (hareket kapalı, eski tarayıcı) hemen. */
export const afterExit = (el: Element, done: () => void) => void Promise.allSettled(el.getAnimations().map((a) => a.finished)).then(done)
