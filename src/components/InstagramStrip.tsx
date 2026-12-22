import { business, shots } from '../data'
import { formatMonth } from '../lib/format'
import Button from './Button'
import Icon from './Icon'
import Logo from './Logo'
import Picture from './Picture'

const frames = shots.filter((s) => s.instagram)

/**
 * "Tepsiden tezgâha" bölümünün altındaki Instagram şeridi (ana sayfa, koyu zemin).
 * Instagram'ın hazır kutusu kullanılmaz: dış betik ve çerez getirir (security.md), girişsiz ziyaretçiye kayıt penceresi açar.
 * Gönderiler de girişsiz açılmadığı için bağlantı profile gider.
 */
export default function InstagramStrip({ className = '' }: { className?: string }) {
  const { url, handle, followers, asOf } = business.instagram
  return (
    <div className={`grid items-center gap-8 border-t border-granit-700 pt-10 lg:grid-cols-[2fr_3fr] lg:gap-16 ${className}`}>
      <div>
        <div className="flex items-center gap-4">
          <span className="flex size-16 shrink-0 items-center justify-center rounded-full border-3 border-kirmizi-600 bg-white p-1.5 ring-3 ring-yesil-500 sm:size-20">
            <Logo className="h-auto" sizes="5rem" />
          </span>
          <p className="min-w-0">
            <span className="block font-semibold break-words sm:text-lg">@{handle}</span>
            <span className="block">
              <strong className="font-serif text-xl text-altin-300">{(followers / 1000).toLocaleString('tr-TR')} bin</strong> takipçi{' '}
              <span className="text-sm whitespace-nowrap">({formatMonth(asOf)})</span>
            </span>
          </p>
        </div>
        <h3 className="belir mt-6 font-serif text-2xl font-zarif text-altin-300">Tepsiler Instagram’da</h3>
        <p className="mt-2 max-w-prose">Baklava ve tatlı videolarımızı paylaşıyoruz. Takip edin, canınız çekince uğrayın.</p>
        <Button href={url} icon={<Icon name="instagram" />} className="mt-6">Instagram’da takip edin</Button>
      </div>
      <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`@${handle} Instagram profilini aç`} className="group block rounded-card">
        {/* Telefonda tek sırada üç kare, geniş ekranda dört */}
        <span className="grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3">
          {frames.map(({ name, alt }, i) => (
            <span key={name} className={`block overflow-hidden rounded-xl ${i > 2 ? 'max-sm:hidden' : ''}`}>
              <Picture
                name={name}
                alt={alt}
                sizes="(min-width: 1152px) 9rem, (min-width: 640px) 22vw, 31vw"
                className="aspect-square w-full object-cover transition-transform duration-(--dur-slow) ease-out group-hover:scale-105 motion-reduce:transform-none"
              />
            </span>
          ))}
        </span>
        <span className="mt-3 block text-sm">Kareler dükkânımızda çekildi.</span>
      </a>
    </div>
  )
}
