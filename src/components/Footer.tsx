import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { business, publishedCategories } from '../data'
import { addressLine, directionsUrl, placeOf } from '../lib/maps'
import { setStopped, useMotion } from '../lib/motion'
import { legalLines } from '../lib/seller'
import { buildAskLink } from '../lib/whatsapp'
import Button from './Button'
import Container from './Container'
import Icon from './Icon'
import Logo from './Logo'
import OpenStatus from './OpenStatus'
import { BaklavaPlate, CakeSlice, Cookies, Eclair, Pistachios, RicePudding, TeaGlass } from './Treats'
import WhatsAppIcon from './WhatsAppIcon'

const linkClass = 'group inline-flex min-h-11 items-center gap-3 hover:text-altin-300'
const shine = ['[animation-delay:600ms]', '[animation-delay:1100ms]', '[animation-delay:1600ms]']

/** Raf sırası. Hepsi aynı çizim kutusunda (120×120), eşit genişlikte durur. Telefonda beşi görünür. */
const shelf = [
  { Art: TeaGlass, className: 'max-w-24' },
  { Art: Cookies, className: 'max-w-24' },
  { Art: RicePudding, className: 'max-w-24 max-sm:hidden' },
  { Art: BaklavaPlate, className: 'max-w-28' },
  { Art: Eclair, className: 'max-w-24' },
  { Art: Pistachios, className: 'max-w-20 max-sm:hidden' },
  { Art: CakeSlice, className: 'max-w-24' },
]

/** Üstten bakılan baklava dilimi: başlık, madde ve ayraç süsü */
const Slice = ({ className = 'w-3' }: { className?: string }) => (
  <svg viewBox="0 0 24 32" aria-hidden className={`shrink-0 ${className}`}>
    <path className="fill-altin-500" d="M12 0 24 16 12 32 0 16z" />
    <path className="fill-altin-300" d="M12 0 24 16H0z" />
    <path className="fill-fistik-500" d="m12 9 5.5 7-5.5 7-5.5-7z" />
  </svg>
)

const Heading = ({ id, children }: { id?: string; children: ReactNode }) => (
  <h2 id={id} className="mb-3 flex items-center gap-3 text-2xl font-zarif text-altin-300"><Slice className="w-4" />{children}</h2>
)

/** Telefonda başlığa dokununca açılan bağlantı listesi; geniş ekranda hep açık */
function FoldNav({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <nav aria-labelledby={id} className="flex flex-col">
      <h2 id={id} className="mb-3 text-2xl font-zarif text-altin-300">
        <button type="button" aria-expanded={open} aria-controls={`${id}-liste`} onClick={() => setOpen(!open)} className="flex min-h-11 w-full cursor-pointer items-center gap-3 text-left lg:hidden">
          <Slice className="w-4" />{title}
          <Icon name="asagiOk" className={`ml-auto size-5 transition-transform duration-(--dur-base) motion-reduce:transition-none ${open ? 'rotate-180' : ''}`} />
        </button>
        <span className="flex items-center gap-3 max-lg:hidden"><Slice className="w-4" />{title}</span>
      </h2>
      <ul id={`${id}-liste`} className={open ? '' : 'max-lg:hidden'}>{children}</ul>
    </nav>
  )
}

const PageLink = ({ to, children }: { to: string; children: ReactNode }) => (
  <li>
    <Link to={to} className={linkClass}>
      <Slice className="w-2 transition-transform duration-(--dur-fast) group-hover:scale-150 motion-reduce:transform-none" />
      {children}
    </Link>
  </li>
)

const ContactLink = ({ href, icon, children }: { href: string; icon: 'telefon' | 'yolTarifi' | 'instagram'; children: ReactNode }) => (
  <li>
    <a href={href} {...(href.startsWith('https') && { target: '_blank', rel: 'noopener noreferrer' })} className={linkClass}>
      <span className="flex size-9 items-center justify-center rounded-full border border-altin-500 text-altin-300 transition-colors duration-(--dur-fast) group-hover:bg-altin-300 group-hover:text-granit-900"><Icon name={icon} className="size-4.5" /></span>
      {children}
    </a>
  </li>
)

export default function Footer() {
  const { stopped, reduced } = useMotion()
  const places = [
    { id: 'merkez', name: 'Merkez', line: addressLine, hours: business.hours },
    ...business.branches.map((b) => ({ id: b.id, name: `${b.name} şubesi`, line: placeOf(b).addressLine, hours: b.hours })),
  ]

  return (
    // content-visibility: footer ekrana yaklaşınca çizilir, altın parıltı ve buhar da o zaman başlar (yükseklikler yaklaşık)
    <footer className="relative overflow-hidden bg-granit-900 text-mermer-100 [contain-intrinsic-size:auto_97rem] [content-visibility:auto] lg:[contain-intrinsic-size:auto_68rem]">
      <div aria-hidden className="bant" />
      <div aria-hidden className="baklava-desen absolute inset-0 opacity-6" />

      {/* Tezgâh: dükkândaki altın yazı, altında çay ve tatlılar tek rafta */}
      <Container className="relative pt-14 lg:pt-20">
        <p className="flex flex-wrap items-center justify-center gap-x-[2.6vw] gap-y-1 font-serif text-serit font-light tracking-genis text-altin-300 sm:gap-x-4 sm:text-5xl lg:max-xl:gap-x-3 lg:max-xl:text-4xl">
          {['pasta', 'baklava', 'fırın'].map((word, i) => (
            <span key={word} className="inline-flex items-center gap-x-[2.6vw] sm:gap-x-4">
              {i > 0 && <Slice className="w-3 sm:w-4" />}
              <span className={`parilti ${shine[i]}`}>{word}</span>
            </span>
          ))}
        </p>
        <div aria-hidden className="mx-auto mt-10 flex max-w-3xl items-end justify-between gap-3 border-b border-altin-500/40 px-2 pb-1 sm:gap-6 lg:mt-12">
          {shelf.map(({ Art, className }, i) => <Art key={i} className={`min-w-0 flex-1 ${className}`} />)}
        </div>
      </Container>

      <Container className="relative grid grid-cols-2 gap-x-6 gap-y-12 py-14 lg:grid-cols-[1.25fr_1.5fr_1fr_1fr] lg:gap-x-10 lg:py-20">
        <div className="relative flex flex-col items-start max-lg:col-span-2 sm:max-lg:col-span-1">
          <span className="inline-block rounded-card bg-white px-5 py-4 shadow-kart-ust"><Logo alt={`Gaziantepli ${business.name} logosu`} className="h-24" sizes="11.4rem" /></span>
          <p className="mt-5 font-serif text-2xl leading-snug text-altin-300">{business.brand.slogan}</p>
          <p className="mt-1">{business.founded}’ten beri</p>
          <Button variant="whatsapp" href={buildAskLink()} icon={<WhatsAppIcon />} className="mt-5 whitespace-nowrap lg:max-xl:px-4">WhatsApp ile Sipariş</Button>
        </div>

        <address className="relative not-italic max-lg:col-span-2 sm:max-lg:col-span-1">
          <Heading>Bize ulaşın</Heading>
          <ul className="space-y-1">
            <ContactLink href={`tel:${business.phone}`} icon="telefon">{business.phoneDisplay}</ContactLink>
            <ContactLink href={directionsUrl} icon="yolTarifi">Yol tarifi al</ContactLink>
            <ContactLink href={business.instagram.url} icon="instagram">Instagram’da takip edin</ContactLink>
          </ul>
          {places.map((p) => (
            <div key={p.id} className="mt-5 border-l-2 border-altin-500 pl-4">
              <h3 className="font-zarif text-altin-300">{p.name}</h3>
              <p className="text-wrap">{p.line}</p>
              <p><OpenStatus hours={p.hours} /></p>
            </div>
          ))}
        </address>

        <FoldNav id="footer-lezzet" title="Lezzetler">
          {publishedCategories.map((c) => <PageLink key={c.slug} to={`/lezzetlerimiz/${c.slug}`}>{c.name}</PageLink>)}
          <PageLink to="/ozel-gun-pastasi">Özel gün pastası</PageLink>
        </FoldNav>

        <FoldNav id="footer-bilgi" title="Bilgi">
          <PageLink to="/hakkimizda">Hikâyemiz</PageLink>
          <PageLink to="/iletisim">İletişim ve konum</PageLink>
          <PageLink to="/siparis-bilgilendirme">Sipariş bilgilendirme</PageLink>
          <PageLink to="/gizlilik">Gizlilik</PageLink>
        </FoldNav>
      </Container>

      {/* Dilim dilim baklavadan yazılmış ad (süs): işletme adı logoda ve alt satırda zaten yazar */}
      <Container className="relative">
        <p aria-hidden className="baklava-yazi text-center font-serif leading-none font-bold select-none">{business.name.split(' ')[0]}</p>
      </Container>

      <div className="relative border-t border-granit-700 bg-granit-900">
        <Container className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-4 text-sm">
          <p>{[business.name, ...legalLines].join(' · ')}</p>
          {!reduced && (
            <button type="button" onClick={() => setStopped(!stopped)} className="inline-flex min-h-11 cursor-pointer items-center gap-2 hover:underline">
              <Icon name={stopped ? 'oynat' : 'duraklat'} className="size-5" />
              {stopped ? 'Animasyonları başlat' : 'Animasyonları durdur'}
            </button>
          )}
        </Container>
      </div>
    </footer>
  )
}
