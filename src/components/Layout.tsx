import { Suspense, useEffect, useLayoutEffect, useRef, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { useCart, watchCart } from '../lib/cart'
import { useReveals } from '../lib/effects'
import { watchMotion } from '../lib/motion'
import { usePageTransition } from '../lib/page-transition'
import { pageFor } from '../pages'
import CartBar from './CartBar'
import Footer from './Footer'
import Header from './Header'
import { CartPanel, preloadParts } from './lazy'
import Splash from './Splash'
import OfflineNote from './OfflineNote'

export default function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const main = useRef<HTMLElement>(null)
  const shownPath = useRef(pathname)

  const cartOpen = useCart((s) => s.open)
  const message = useCart((s) => s.message)

  useEffect(watchMotion, [])
  useEffect(watchCart, [])
  useEffect(preloadParts, [])

  // Sayfa değişince: başlık güncellenir, en üste çıkılır, odak içeriğe geçer (ekran okuyucu yeni sayfayı duyurur).
  useLayoutEffect(() => {
    if (shownPath.current === pathname) return
    shownPath.current = pathname
    const page = pageFor(pathname)
    document.title = page.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', page.description)
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (canonical) canonical.href = new URL(page.path, canonical.href).href
    window.scrollTo(0, 0)
    main.current?.focus({ preventScroll: true })
  }, [pathname])

  // Yukarıdakinden sonra gelir: geçiş, yeni sayfa en üstteyken başlar
  usePageTransition()
  useReveals()

  return (
    <>
      {pathname === '/' && <Splash />}
      <a
        href="#icerik"
        className="sr-only z-(--z-atla) rounded-full bg-granit-900 px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:px-5 focus:py-3"
      >
        İçeriğe geç
      </a>
      <OfflineNote />
      <Header />
      <main id="icerik" ref={main} tabIndex={-1} className="focus-visible:shadow-none focus-visible:outline-none">
        {children}
      </main>
      <Footer />
      <CartBar />
      {cartOpen && <Suspense><CartPanel /></Suspense>}
      <output className="sr-only">{message}</output>
    </>
  )
}
