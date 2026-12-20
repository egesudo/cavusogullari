import { useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useMotion } from './motion'

/**
 * A13 sayfa geçişi: site içi bağlantıda eski sayfa yumuşakça yenisine döner (tarayıcının View Transitions özelliği).
 * react-router bunu yalnızca veri yönlendiricisinde destekler, o yüzden tıklama burada karşılanır.
 * Destek yoksa, hareket kapalıysa veya pencere açıksa bağlantı olağan şekilde çalışır.
 */
export function usePageTransition() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const shown = useRef<(() => void) | null>(null)

  // Yeni sayfa ekrana yazıldı: tarayıcı geçişi başlatabilir
  useLayoutEffect(() => {
    shown.current?.()
    shown.current = null
  }, [pathname])

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = e.target instanceof Element ? e.target.closest('a') : null
      const { stopped, reduced } = useMotion.getState()
      if (!link || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || link.target) return
      if (link.origin !== location.origin || link.hash || link.pathname === location.pathname) return
      if (stopped || reduced || !document.startViewTransition || document.querySelector('dialog[open]')) return
      // Link bileşeni, engellenmiş tıklamada kendisi yönlendirmez
      e.preventDefault()
      const to = link.pathname + link.search
      const transition = document.startViewTransition(
        () =>
          new Promise<void>((resolve) => {
            shown.current = resolve
            void navigate(to)
          }),
      )
      // Hızlı ikinci tıklama geçişi yarıda keser, sayfa yine açılır
      transition.ready.catch(() => {})
      transition.finished.catch(() => {})
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [navigate])
}
