import { useEffect, useRef, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { watchMotion } from '../lib/motion'
import { pageFor } from '../pages'
import Footer from './Footer'
import Header from './Header'

export default function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const main = useRef<HTMLElement>(null)
  const shownPath = useRef(pathname)

  useEffect(watchMotion, [])

  // Sayfa değişince: başlık güncellenir, en üste çıkılır, odak içeriğe geçer (ekran okuyucu yeni sayfayı duyurur).
  useEffect(() => {
    if (shownPath.current === pathname) return
    shownPath.current = pathname
    const page = pageFor(pathname)
    document.title = page.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', page.description)
    window.scrollTo(0, 0)
    main.current?.focus({ preventScroll: true })
  }, [pathname])

  return (
    <>
      <a
        href="#icerik"
        className="sr-only z-50 rounded-full bg-kakao-900 px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:px-5 focus:py-3"
      >
        İçeriğe geç
      </a>
      <Header />
      <main id="icerik" ref={main} tabIndex={-1} className="focus-visible:shadow-none focus-visible:outline-none">
        {children}
      </main>
      <Footer />
    </>
  )
}
