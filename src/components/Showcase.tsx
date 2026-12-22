import { Suspense, useRef, useState } from 'react'
import { photoNote, products } from '../data'
import showcase from '../data/showcase.json'
import { slideIn, useOnChange } from '../lib/effects'
import { firstChoice, optionsOf, priceFor } from '../lib/pricing'
import Breadcrumb from './Breadcrumb'
import Button from './Button'
import Container from './Container'
import Picture from './Picture'
import Price from './Price'
import { ProductDialog } from './lazy'

const find = (id: string) => products.find((p) => p.id === id)!
const center = find(showcase.center)
const around = showcase.around.map(find)

/** Seçimin adı: "500 g", "1 adet", "0 Numara" */
const unitOf = (pricing: (typeof center)['pricing']) => {
  const price = priceFor(pricing, firstChoice(pricing))
  return optionsOf(pricing).find((o) => o.price === price)?.label
}

/**
 * Lezzetlerimiz sayfasının başı: ortada yaş pasta, çevresinde yavaşça dönen çeşitler.
 * Dönüş yalnızca CSS'tir (index.css "Dönen vitrin"): JS yüklenmeden de çalışır, hareket kapalıysa ürünler yerinde durur.
 * Üzerine gelince, klavyeyle gezerken ve ürün penceresi açıkken bekler.
 */
export default function Showcase() {
  const [front, setFront] = useState(around[0])
  const [open, setOpen] = useState<typeof center | null>(null)
  const name = useRef<HTMLSpanElement>(null)
  useOnChange(front.id, () => slideIn(name.current, 12))

  return (
    <section aria-labelledby="vitrin-baslik" className="vitrin relative overflow-hidden text-white">
      <div aria-hidden className="dilim-desen absolute inset-0 text-altin-300 opacity-10" />
      <Container className="relative grid items-center gap-x-10 py-8 sm:py-10 lg:grid-cols-[5fr_7fr]">
        <div className="self-end">
          <Breadcrumb current="Lezzetlerimiz" />
          <h1 id="vitrin-baslik" className="mt-3 text-h1 font-zarif text-white lg:text-6xl">
            Bütün <span className="text-altin-300">lezzetlerimiz</span> bir arada
          </h1>
        </div>

        <div className="vitrin-sahne max-w-2xl max-sm:-mx-3 sm:w-full sm:justify-self-center lg:row-span-2" data-bekle={open ? '' : undefined}>
          <ul className="vitrin-tur" aria-label="Vitrindeki çeşitler">
            {[center, ...around].map((p, i) => (
              <li key={p.id} className={i ? 'vitrin-urun' : 'vitrin-orta'} onAnimationIteration={i ? () => setFront(p) : undefined}>
                <button
                  type="button"
                  aria-haspopup="dialog"
                  aria-label={`${p.name}, fiyat ve ayrıntılar`}
                  onClick={() => setOpen(p)}
                  onPointerEnter={i ? () => setFront(p) : undefined}
                  onFocus={i ? () => setFront(p) : undefined}
                  className="block w-full cursor-pointer rounded-card"
                >
                  <Picture
                    name={`vitrin-${p.id}`}
                    alt={p.image.alt}
                    sizes={i ? '(min-width: 768px) 12rem, 29vw' : '(min-width: 768px) 24rem, 56vw'}
                    priority={!i}
                    className="h-auto w-full"
                  />
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-6 self-start lg:mt-4">
          {/* Telefonda vitrin öne alınır, açıklama en sonda kalır */}
          <div className="max-w-xl max-lg:order-last">
            <p className="text-lg">
              Yaş pasta boya, sütlü tatlılar adede, diğer ürünler gramaja göre fiyatlanır. Siparişinizi WhatsApp’tan verip pastaneden teslim alabilir veya paket servis için sorabilirsiniz.
            </p>
            {photoNote && <p className="mt-2 text-sm">{photoNote}</p>}
          </div>
          {/* Satır düzeni ürün adının uzunluğuna bağlı değil, yoksa her değişimde sayfa oynar */}
          <div className="flex flex-col items-start justify-between gap-4 border-t border-white/40 pt-5 sm:max-lg:flex-row sm:max-lg:items-end xl:flex-row xl:items-end">
            <p>
              <span className="block text-sm font-semibold">Vitrinde şimdi</span>
              <span ref={name} className="block font-serif text-vitrin-ad leading-tight whitespace-nowrap font-zarif text-altin-300">{front.name}</span>
              <Price value={priceFor(front.pricing, firstChoice(front.pricing))} className="text-2xl text-white" />{' '}
              <span className="text-sm">{unitOf(front.pricing)}, KDV dahil</span>
            </p>
            <Button variant="ikincil" onClick={() => setOpen(front)} aria-haspopup="dialog" className="bg-white">
              İncele ve ekle<span className="sr-only">: {front.name}</span>
            </Button>
          </div>
        </div>
      </Container>
      {open && <Suspense><ProductDialog key={open.id} product={open} initial={firstChoice(open.pricing)} onClose={() => setOpen(null)} /></Suspense>}
    </section>
  )
}
