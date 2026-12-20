import { useState } from 'react'
import Button from '../components/Button'
import Card from '../components/Card'
import ChipGroup from '../components/ChipGroup'
import Container from '../components/Container'
import Divider from '../components/Divider'
import Icon, { type IconName } from '../components/Icon'
import Logo from '../components/Logo'
import Picture from '../components/Picture'
import SignBadge from '../components/SignBadge'
import WhatsAppIcon from '../components/WhatsAppIcon'
import { business, products } from '../data'
import { formatGrams, formatPrice, priceFor } from '../lib/pricing'

// Faz 3 kontrol sayfası: tasarım sistemi bir arada. Faz 5'te gerçek ana sayfayla değişir.
const iconNames: IconName[] = [
  'pastaDilimi', 'ekler', 'baklava', 'kase', 'kurabiye', 'cay', 'saat', 'konum', 'telefon', 'sepet', 'yildiz',
  'kopyala', 'yolTarifi', 'menu', 'kapat', 'arti', 'eksi', 'onay', 'sagOk', 'asagiOk', 'duraklat', 'oynat',
  'sut', 'gluten', 'yumurta', 'findik', 'fistik', 'susam',
]
const ekler = products.find((p) => p.id === 'ekler')!
const pasta = products.find((p) => p.id === 'yas-pasta')!

export default function Home() {
  const [grams, setGrams] = useState(500)
  const [size, setSize] = useState('7–8 kişilik')

  return (
    <main>
      <Container className="py-8">
        <Logo className="text-kakao-700" />
      </Container>

      <section className="relative overflow-hidden bg-kakao-900 py-bolum text-krema-100">
        <div aria-hidden className="dilim-desen absolute inset-0 text-altin-500 opacity-15" />
        <Container className="relative grid items-center gap-10 md:grid-cols-2">
          <div>
            <h1 className="text-h1 font-semibold text-altin-300">{business.name}</h1>
            <p className="mt-4 text-lg">Site hazırlanıyor. Bu sayfa tasarım sisteminin kontrolü içindir.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button variant="altin">Lezzetleri Keşfet</Button>
              <Button variant="whatsapp" icon={<WhatsAppIcon />}>WhatsApp ile Sipariş</Button>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-sm">
            <Picture
              name="dis-cephe-kose"
              alt="Çavuşoğulları Pastahanesi'nin gün batımında köşe cephesi, ışıklı tabelası ve asılı yuvarlak baklava tabelası"
              sizes="(min-width: 768px) 24rem, 100vw"
              priority
              className="kemer w-full"
            />
            <SignBadge spin className="absolute -bottom-6 -left-4 size-32" />
          </div>
        </Container>
      </section>

      <Container className="py-bolum">
        <h2 className="text-3xl font-semibold">Butonlar</h2>
        <div className="mt-5 flex flex-wrap gap-3">
          <Button>Sepete ekle</Button>
          <Button variant="ikincil" icon={<Icon name="kopyala" />}>Mesajı kopyala</Button>
          <Button variant="whatsapp" icon={<WhatsAppIcon />}>WhatsApp’tan sor</Button>
          <Button disabled>Tükendi</Button>
        </div>
        <Divider className="my-12" />

        <h2 className="text-3xl font-semibold">Kartlar ve seçiciler</h2>
        <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Card as="article">
            <Picture name={ekler.image.src} alt={ekler.image.alt} sizes="(min-width: 1024px) 22rem, (min-width: 640px) 45vw, 90vw" className="w-full" />
            <div className="p-5">
              <h3 className="text-xl font-semibold">{ekler.name}</h3>
              <p className="mt-1 mb-4">{ekler.short}</p>
              <ChipGroup legend="Gramaj" value={grams} onChange={setGrams} options={[500, 1000].map((g) => ({ value: g, label: formatGrams(g) }))} />
              <p className="mt-4 font-serif text-2xl font-semibold text-kakao-700">{formatPrice(priceFor(ekler.pricing, { grams, qty: 1 }))}</p>
              <p className="text-sm">KDV dahil</p>
            </div>
          </Card>
          <Card as="article">
            <Picture name={pasta.image.src} alt={pasta.image.alt} sizes="(min-width: 1024px) 22rem, (min-width: 640px) 45vw, 90vw" className="w-full" />
            <div className="p-5">
              <h3 className="text-xl font-semibold">{pasta.name}</h3>
              <p className="mt-1 mb-4">{pasta.short}</p>
              <ChipGroup legend="Boy" value={size} onChange={setSize} options={pasta.pricing.type === 'boy' ? pasta.pricing.sizes.map((s) => ({ value: s.label, label: s.label })) : []} />
              <p className="mt-4 font-serif text-2xl font-semibold text-kakao-700">{formatPrice(priceFor(pasta.pricing, { size, qty: 1 }))}</p>
              <p className="text-sm">KDV dahil</p>
            </div>
          </Card>
          <Card>
            <Picture name="urun-ibiza-tatli-01" alt="" sizes="22rem" className="w-full" />
          </Card>
        </div>
        <Divider className="my-12" />

        <h2 className="text-3xl font-semibold">İkonlar</h2>
        <ul className="mt-5 grid grid-cols-4 gap-4 text-kakao-700 sm:grid-cols-7">
          {iconNames.map((n) => (
            <li key={n} className="flex flex-col items-center gap-2 text-sm">
              <Icon name={n} className="size-10" />
              {n}
            </li>
          ))}
        </ul>
      </Container>
    </main>
  )
}
