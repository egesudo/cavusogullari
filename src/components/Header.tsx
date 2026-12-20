import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { business } from '../data'
import { useCart } from '../lib/cart'
import { buildAskLink } from '../lib/whatsapp'
import Button from './Button'
import CartButton from './CartButton'
import Container from './Container'
import Icon from './Icon'
import Logo from './Logo'
import OpenStatus from './OpenStatus'
import WhatsAppIcon from './WhatsAppIcon'

const links = [
  { to: '/lezzetlerimiz', label: 'Lezzetlerimiz' },
  { to: '/hakkimizda', label: 'Hakkımızda' },
  { to: '/iletisim', label: 'İletişim' },
]

function NavLinks() {
  return links.map(({ to, label }) => (
    <li key={to}>
      <NavLink
        to={to}
        className={({ isActive }) =>
          `flex min-h-12 items-center rounded-full px-4 font-semibold hover:bg-mermer-100 ${isActive ? 'underline decoration-kirmizi-600 decoration-3 underline-offset-8' : ''}`
        }
      >
        {label}
      </NavLink>
    </li>
  ))
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const hasItems = useCart((s) => s.lines.length > 0)
  const toggle = useRef<HTMLButtonElement>(null)
  const { pathname } = useLocation()

  // Sayfa değişince menü kapanır
  const [lastPath, setLastPath] = useState(pathname)
  if (lastPath !== pathname) {
    setLastPath(pathname)
    setMenuOpen(false)
  }

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setMenuOpen(false)
      toggle.current?.focus()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <>
      <div className="bg-granit-900 text-sm text-mermer-100">
        <Container className="flex min-h-11 items-center justify-between gap-4">
          <OpenStatus />
          <a href={`tel:${business.phone}`} className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap hover:underline">
            <Icon name="telefon" className="size-4" />
            {business.phoneDisplay}
          </a>
        </Container>
      </div>

      <header className="sticky top-0 z-40 bg-kutu-50">
        <Container className="flex min-h-18 items-center justify-between gap-3 py-2">
          <Link to="/" aria-label={`${business.name}, ana sayfa`} className="min-w-0 rounded-full">
            <Logo />
          </Link>

          <nav aria-label="Ana menü" className="hidden lg:block">
            <ul className="flex gap-1">
              <NavLinks />
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <Button
              variant="whatsapp"
              href={buildAskLink()}
              icon={<WhatsAppIcon />}
              aria-label="WhatsApp ile Sipariş"
              className={`max-md:w-12 max-md:px-0 ${hasItems ? 'max-md:hidden' : ''}`}
            >
              <span className="hidden md:inline">WhatsApp ile Sipariş</span>
            </Button>
            {/* Dar ekranda WhatsApp ile yer değiştirir: sepet doluyken sepet, boşken WhatsApp */}
            <CartButton className={hasItems ? 'inline-flex' : 'hidden md:inline-flex'} />
            <button
              ref={toggle}
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobil-menu"
              aria-label={menuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
              onClick={() => setMenuOpen(!menuOpen)}
              className="inline-flex size-12 cursor-pointer items-center justify-center rounded-full border-2 border-granit-700 lg:hidden"
            >
              <Icon name={menuOpen ? 'kapat' : 'menu'} />
            </button>
          </div>
        </Container>

        <nav id="mobil-menu" aria-label="Mobil menü" hidden={!menuOpen} className="border-t border-mermer-100 pb-4 lg:hidden">
          <Container>
            <ul className="flex flex-col gap-1 pt-3 text-lg">
              <NavLinks />
            </ul>
          </Container>
        </nav>
        <div aria-hidden className="bant" />
      </header>
    </>
  )
}
