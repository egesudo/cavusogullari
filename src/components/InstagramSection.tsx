import { business } from '../data'
import { formatMonth } from '../lib/format'
import Button from './Button'
import Container from './Container'
import Icon from './Icon'
import Logo from './Logo'
import Picture from './Picture'

// Dükkânın kendi videolarından kareler (scripts/video.mjs). Instagram'dan içerik çekilmez.
const shots = [
  { name: 'kare-tepsiler', alt: 'Yan yana duran sarı, yeşil ve kızarmış baklava tepsileri' },
  { name: 'kare-pastalar', alt: 'Cam vitrinde raf raf dizilmiş yaş pastalar' },
  { name: 'kare-tezgah', alt: 'Tezgâhta halka tatlısı, tulumba ve baklava tepsileri' },
  { name: 'kare-vitrin', alt: 'Dükkânın içi: altın harflerle pasta ve baklava yazısı, altında pasta vitrini' },
]

/**
 * Instagram'ın hazır kutusu kullanılmaz: dış betik ve çerez getirir (security.md), girişsiz ziyaretçiye kayıt penceresi açar.
 * Gönderiler de girişsiz açılmadığı için bağlantı profile gider.
 */
export default function InstagramSection() {
  const { url, handle, followers, asOf } = business.instagram
  return (
    <section aria-labelledby="instagram" className="relative overflow-hidden bg-granit-900 py-bolum text-mermer-100">
      <div aria-hidden className="dilim-desen absolute inset-0 text-altin-500 opacity-15" />
      <Container className="relative grid items-center gap-10 md:grid-cols-2 lg:gap-16">
        <div>
          <div className="flex items-center gap-4">
            <span className="flex size-20 shrink-0 items-center justify-center rounded-full border-3 border-kirmizi-600 bg-white p-2 ring-3 ring-yesil-500 sm:size-24">
              <Logo className="h-auto" />
            </span>
            <p className="min-w-0">
              <span className="block font-semibold break-words sm:text-lg">@{handle}</span>
              <span className="block">
                <strong className="font-serif text-xl text-altin-300">{(followers / 1000).toLocaleString('tr-TR')} bin</strong> takipçi{' '}
                <span className="text-sm whitespace-nowrap">({formatMonth(asOf)})</span>
              </span>
            </p>
          </div>
          <h2 id="instagram" className="belir mt-8 text-3xl font-semibold text-altin-300 sm:text-4xl">Tepsiler Instagram’da</h2>
          <p className="mt-4 max-w-prose text-lg">Baklava ve tatlı videolarımızı Instagram’da paylaşıyoruz. Takip edin, canınız çekince uğrayın.</p>
          <Button href={url} icon={<Icon name="instagram" />} className="mt-8">Instagram’da takip edin</Button>
        </div>
        <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`@${handle} Instagram profilini aç`} className="group block rounded-card">
          <span className="grid grid-cols-2 gap-2 sm:gap-3">
            {shots.map(({ name, alt }) => (
              <span key={name} className="block overflow-hidden rounded-xl">
                <Picture
                  name={name}
                  alt={alt}
                  sizes="(min-width: 1152px) 17rem, (min-width: 768px) 24vw, 46vw"
                  className="aspect-square w-full object-cover transition-transform duration-(--dur-slow) ease-out group-hover:scale-105 motion-reduce:transform-none"
                />
              </span>
            ))}
          </span>
          <span className="mt-3 block text-sm">Kareler dükkânımızda çekildi.</span>
        </a>
      </Container>
    </section>
  )
}
