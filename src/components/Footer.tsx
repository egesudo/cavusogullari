import { Link } from 'react-router-dom'
import { business, publishedCategories } from '../data'
import { addressLine, directionsUrl, placeOf } from '../lib/maps'
import { setStopped, useMotion } from '../lib/motion'
import { hoursOf, hoursText } from '../lib/open-status'
import { legalLines } from '../lib/seller'
import Container from './Container'
import GoldenTrio from './GoldenTrio'
import Icon from './Icon'
import Logo from './Logo'

const linkClass = 'inline-flex min-h-11 items-center gap-2 hover:underline'
const headingClass = 'mb-2 text-lg font-semibold text-altin-300'

export default function Footer() {
  const { stopped, reduced } = useMotion()

  return (
    <footer className="bg-granit-900 text-mermer-100">
      <div aria-hidden className="bant" />
      <div className="border-b border-granit-700">
        <Container className="py-8">
          <GoldenTrio className="justify-center text-xl sm:text-4xl" />
        </Container>
      </div>
      <Container className="grid grid-cols-2 gap-x-6 gap-y-10 py-14 lg:grid-cols-4">
        <div className="max-sm:col-span-2">
          <span className="inline-block rounded-card bg-white px-4 py-3"><Logo alt={`Gaziantepli ${business.name} logosu`} className="h-20" /></span>
          <p className="mt-4 font-serif text-lg text-altin-300">{business.brand.slogan}</p>
          <p className="mt-1">Kuruluş {business.founded}</p>
          <p>{hoursText}</p>
        </div>

        <address className="not-italic max-sm:col-span-2">
          <h2 className={headingClass}>Bize ulaşın</h2>
          <p>{addressLine}</p>
          <p>
            <a href={`tel:${business.phone}`} className={linkClass}>
              <Icon name="telefon" className="size-5" />
              {business.phoneDisplay}
            </a>
          </p>
          <p>
            <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
              <Icon name="yolTarifi" className="size-5" />
              Yol tarifi al
            </a>
          </p>
          <p>
            <a href={business.instagram.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
              <Icon name="instagram" className="size-5" />
              Instagram’da takip edin
            </a>
          </p>
          {business.branches.map((b) => (
            <div key={b.id} className="mt-4">
              <h3 className="font-semibold text-altin-300">{b.name} şubesi</h3>
              <p>{placeOf(b).addressLine}</p>
              <p>{hoursOf(b.hours)}</p>
            </div>
          ))}
        </address>

        <nav aria-labelledby="footer-lezzet">
          <h2 id="footer-lezzet" className={headingClass}>Lezzetlerimiz</h2>
          <ul>
            {publishedCategories.map((c) => (
              <li key={c.slug}>
                <Link to={`/lezzetlerimiz/${c.slug}`} className={linkClass}>{c.name}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="footer-bilgi">
          <h2 id="footer-bilgi" className={headingClass}>Bilgi</h2>
          <ul>
            <li><Link to="/ozel-gun-pastasi" className={linkClass}>Özel gün pastası</Link></li>
            <li><Link to="/hakkimizda" className={linkClass}>Hikâyemiz</Link></li>
            <li><Link to="/iletisim" className={linkClass}>İletişim ve konum</Link></li>
            <li><Link to="/siparis-bilgilendirme" className={linkClass}>Sipariş bilgilendirme</Link></li>
            <li><Link to="/gizlilik" className={linkClass}>Gizlilik</Link></li>
          </ul>
        </nav>
      </Container>

      <div className="border-t border-granit-700">
        <Container className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-4 text-sm">
          <p>{[business.name, ...legalLines].join(' · ')}</p>
          {!reduced && (
            <button type="button" onClick={() => setStopped(!stopped)} className={`cursor-pointer ${linkClass}`}>
              <Icon name={stopped ? 'oynat' : 'duraklat'} className="size-5" />
              {stopped ? 'Animasyonları başlat' : 'Animasyonları durdur'}
            </button>
          )}
        </Container>
      </div>
    </footer>
  )
}
