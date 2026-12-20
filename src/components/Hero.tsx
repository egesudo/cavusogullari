import { useRef } from 'react'
import { business } from '../data'
import { useHeroScroll } from '../lib/effects'
import { buildAskLink } from '../lib/whatsapp'
import Button from './Button'
import Container from './Container'
import GoldenTrio from './GoldenTrio'
import Picture from './Picture'
import SignBadge from './SignBadge'
import WhatsAppIcon from './WhatsAppIcon'

/** Mobilde fotoğraf tam genişlik ve metin altta; masaüstünde metin solda, kemerli fotoğraf sağda. */
export default function Hero() {
  const { label, opens, closes } = business.hours
  const section = useRef<HTMLElement>(null)
  const photo = useRef<HTMLDivElement>(null)
  const badge = useRef<HTMLDivElement>(null)
  useHeroScroll(section, photo, badge)
  return (
    <section ref={section} className="relative overflow-hidden bg-granit-900 text-mermer-100">
      <div aria-hidden className="dilim-desen absolute inset-0 text-altin-500 opacity-15 max-md:hidden" />
      <Container className="relative max-md:flex max-md:min-h-[clamp(34rem,calc(100svh-8rem),46rem)] max-md:flex-col max-md:justify-end max-md:pb-8 md:grid md:grid-cols-[6fr_5fr] md:items-center md:gap-12 md:py-20 lg:gap-20">
        <div className="hero-metin relative z-10">
          <h1 className="text-vitrin font-semibold tracking-tight text-altin-300">Halkalı’nın tatlı durağı.</h1>
          <GoldenTrio className="mt-6 text-xl sm:text-2xl" />
          <p className="mt-4 max-w-prose text-lg sm:text-xl">
            Yaş pasta, ekler, soğuk baklava ve sütlü tatlılar. Halkalı Merkez’de {label.toLocaleLowerCase('tr')}{' '}
            <span className="whitespace-nowrap">{opens}–{closes}</span>.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 md:mt-8">
            <Button href="/lezzetlerimiz">Lezzetleri Keşfet</Button>
            <Button variant="whatsapp" href={buildAskLink()} icon={<WhatsAppIcon />}>WhatsApp ile Sipariş</Button>
          </div>
        </div>
        <div ref={photo} className="max-md:absolute max-md:inset-0 md:relative md:mx-auto md:w-full md:max-w-md">
          <div className="h-full overflow-hidden md:kemer">
            <Picture
              name="dis-cephe-kose"
              alt="Pastanenin gün batımında köşe cephesi: ışıklı Gaziantepli Çavuşoğulları tabelası ve asılı yuvarlak baklava tabelası"
              sizes="(min-width: 768px) 28rem, 130vw"
              priority
              className="hero-yakinlas size-full object-cover object-top"
            />
          </div>
          <div aria-hidden className="absolute inset-0 bg-linear-to-t from-granit-900 from-57% to-transparent to-90% md:hidden" />
          <div ref={badge} className="absolute -bottom-6 -left-8 size-36 max-md:hidden"><SignBadge spin className="size-full" /></div>
        </div>
      </Container>
    </section>
  )
}
