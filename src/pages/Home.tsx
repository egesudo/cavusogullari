import BranchCard from '../components/BranchCard'
import Button from '../components/Button'
import CategoryCard from '../components/CategoryCard'
import Container from '../components/Container'
import Faq from '../components/Faq'
import Hero from '../components/Hero'
import Icon, { type IconName } from '../components/Icon'
import InstagramSection from '../components/InstagramSection'
import MapFacade from '../components/MapFacade'
import OccasionTeaser from '../components/OccasionTeaser'
import OpenSign from '../components/OpenSign'
import ProductCard from '../components/ProductCard'
import ReviewMarquee from '../components/ReviewMarquee'
import SyrupDrip from '../components/SyrupDrip'
import VideoCard from '../components/VideoCard'
import WhatsAppIcon from '../components/WhatsAppIcon'
import { business, categories, photoNote, products } from '../data'
import { formatMonth } from '../lib/format'
import { addressLine, directionsUrl } from '../lib/maps'
import { hoursText } from '../lib/open-status'
import { buildAskLink } from '../lib/whatsapp'

const headingClass = 'belir text-h2 font-zarif'
const featured = products.filter((p) => p.featured)

// Alıntılar reviews.json'daki yorumlardan kelimesi kelimesine alınır.
const values: { icon: IconName; title: string; quote: string; author: string }[] = [
  { icon: 'pastaDilimi', title: 'Taze', quote: 'Çok lezzetli ürünler, taze ve kaliteli hizmet.', author: 'Hüseyin Ş.' },
  { icon: 'gulenYuz', title: 'Güler yüz', quote: 'gerçekten çok güler yüzlü insanlar', author: 'Cihat K.' },
  { icon: 'cay', title: 'İkram', quote: 'ayak üstü uğrasam bile çay dahi unutmayan…', author: 'Damla K.' },
]

const steps = [
  { title: 'Sepete ekleyin', text: 'Ürünü, gramajı veya pasta boyunu seçin. Fiyat hemen güncellenir.' },
  { title: 'WhatsApp’a geçin', text: 'Sipariş mesajınız hazır gelir. Göndermeden önce değiştirebilirsiniz.' },
  { title: 'Teslim alın', text: 'Tutarı ve saati WhatsApp’ta teyit ederiz. Pastaneden alın ya da paket servis için sorun.' },
]

export default function Home() {
  const rating = business.googleRating
  return (
    <>
      <Hero />

      <div className="bg-mermer-100">
        <Container>
          <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-1 py-4 font-semibold">
            <li className="flex items-center gap-2">
              <Icon name="yildiz" className="size-5 text-karamel-500" />
              Google’da {rating.value.toLocaleString('tr-TR')}
              <span className="text-sm font-normal">({formatMonth(rating.asOf)})</span>
            </li>
            <li className="flex items-center gap-2"><Icon name="saat" className="size-5" /> {hoursText}</li>
            <li className="flex items-center gap-2"><Icon name="konum" className="size-5" /> Halkalı, {business.address.district}</li>
          </ul>
        </Container>
        <div className="bg-kutu-50"><SyrupDrip /></div>
      </div>

      <section aria-labelledby="tepsiler" className="pt-8 pb-bolum">
        <Container>
          <p className="belir ust-etiket mb-3 text-granit-700">Lezzetlerimiz</p>
          <h2 id="tepsiler" className={headingClass}>Beş tepsi, beş lezzet</h2>
        </Container>
        <ul className="mx-auto mt-8 grid max-w-site gap-5 px-5 max-sm:flex max-sm:snap-x max-sm:snap-mandatory max-sm:scroll-px-5 max-sm:overflow-x-auto max-sm:pb-3 sm:grid-cols-2 sm:px-8 lg:grid-cols-6">
          {categories.map((c, i) => (
            <li key={c.slug} className={`max-sm:w-[75vw] max-sm:shrink-0 max-sm:snap-start ${i < 3 ? 'lg:col-span-2' : 'lg:col-span-3'}`}>
              <CategoryCard category={c} wide={i >= 3} />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="one-cikanlar" className="bg-mermer-100 py-bolum">
        <Container>
          <p className="belir ust-etiket mb-3 text-granit-700">Vitrinden</p>
          <h2 id="one-cikanlar" className={headingClass}>Öne çıkanlar</h2>
          <p className="mt-2 max-w-prose">Müşteri yorumlarında adı geçen yaş pasta, soğuk baklava ve eklerden birer çeşit. Miktarı seçin, sepete ekleyin.</p>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => (
              <li key={p.id}><ProductCard product={p} /></li>
            ))}
          </ul>
          {photoNote && <p className="mt-6 text-sm">{photoNote}</p>}
        </Container>
      </section>

      <section aria-labelledby="nasil" className="py-bolum">
        <Container>
          <p className="belir ust-etiket mb-3 text-granit-700">Sipariş</p>
          <h2 id="nasil" className={headingClass}>Nasıl sipariş verilir?</h2>
          <ol className="mt-8 grid gap-8 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="belir flex gap-4">
                <span aria-hidden className="dilim-rakam flex h-16 w-14 shrink-0 items-center justify-center bg-kirmizi-600 font-serif text-xl font-zarif text-white">{i + 1}</span>
                <div>
                  <h3 className="text-xl font-zarif">{s.title}</h3>
                  <p className="mt-1">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <OccasionTeaser />

      <section aria-labelledby="tezgah" className="relative overflow-hidden bg-granit-900 py-bolum text-mermer-100">
        <div aria-hidden className="dilim-desen absolute inset-0 text-altin-500 opacity-15" />
        <Container className="relative grid items-center gap-10 md:grid-cols-2">
          <VideoCard
            name="baklava-tepsileri"
            alt="Pastanenin tezgâhında yan yana dizili baklava tepsileri"
            sizes="(min-width: 768px) 30rem, 100vw"
            className="mx-auto aspect-4/5 w-full max-w-md rounded-card border border-altin-500"
          />
          <div>
            <p className="belir ust-etiket mb-3 text-altin-300">Ustalık</p>
            <h2 id="tezgah" className={`${headingClass} text-altin-300`}>Tepsiden tezgâha</h2>
            <p className="mt-4 max-w-prose text-lg">
              Baklavalar tezgâhta tepsi tepsi durur. Günün çeşitlerini ve fiyatlarını WhatsApp’tan sorabilirsiniz.
            </p>
            <Button variant="whatsapp" href={buildAskLink('baklava çeşitleri ve fiyatları')} icon={<WhatsAppIcon />} className="mt-8">
              Baklava çeşitlerini sorun
            </Button>
          </div>
        </Container>
      </section>

      <section aria-labelledby="ruh" className="py-bolum">
        <Container className="grid items-center gap-12 md:grid-cols-[5fr_6fr]">
          <VideoCard
            name="dukkan-ici"
            alt="Pastanenin içi: yaş pastalar ve tatlılarla dolu aydınlık vitrin"
            sizes="(min-width: 768px) 28rem, 100vw"
            className="kemer mx-auto aspect-3/4 w-full max-w-md"
          />
          <div>
            <p className="belir ust-etiket mb-3 text-granit-700">Pastanemiz</p>
            <h2 id="ruh" className={headingClass}>İçeri buyurun</h2>
            <p className="mt-3 text-lg">Pastanemizi en iyi müşterilerimiz anlatıyor.</p>
            <ul className="mt-8 space-y-7">
              {values.map((v) => (
                <li key={v.title} className="belir flex gap-4">
                  <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-mermer-100 text-yesil-700"><Icon name={v.icon} className="size-7" draw /></span>
                  <div>
                    <h3 className="text-xl font-zarif">{v.title}</h3>
                    <p>“{v.quote}” <span className="whitespace-nowrap">{v.author}</span></p>
                  </div>
                </li>
              ))}
            </ul>
            <Button variant="ikincil" href="/hakkimizda" className="mt-9">Hikâyemiz ve dükkândan kareler</Button>
          </div>
        </Container>
      </section>

      <section aria-labelledby="yorumlar" className="bg-mermer-100 py-bolum">
        <Container className="mb-8 flex items-end gap-4">
          <svg viewBox="0 0 40 60" aria-hidden className="h-16 w-11 shrink-0 text-karamel-500" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path className="buhar" d="M15 16c-3-3 3-5 0-9" />
            <path className="buhar [animation-delay:1s]" d="M24 16c-3-3 3-5 0-9" />
            <path d="M11 21h18c.6 5-3 8-3 13 0 4.500 4 7 4 12 0 4-2.500 6-6 6h-8c-3.500 0-6-2-6-6 0-5 4-7.500 4-12 0-5-3.600-8-3-13ZM12 28h16M4 56h32" />
          </svg>
          <p className="belir ust-etiket mb-3 text-granit-700">Misafirlerimiz</p>
          <h2 id="yorumlar" className={headingClass}>Çay eşliğinde yorumlar</h2>
        </Container>
        <ReviewMarquee />
      </section>

      <InstagramSection />

      <section aria-labelledby="konum" className="py-bolum">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <p className="belir ust-etiket mb-3 text-granit-700">Bize uğrayın</p>
            <h2 id="konum" className={headingClass}>Konum ve saatler</h2>
            <p className="mt-4 max-w-prose text-lg">{business.name}, {addressLine} adresindedir.</p>
            <div className="mt-6"><OpenSign /></div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={directionsUrl} icon={<Icon name="yolTarifi" />}>Yol tarifi al</Button>
              <Button variant="ikincil" href={`tel:${business.phone}`} icon={<Icon name="telefon" />}>{business.phoneDisplay}</Button>
            </div>
          </div>
          <MapFacade />
          <BranchCard className="lg:col-span-2" />
        </Container>
      </section>

      <section aria-labelledby="sss" className="bg-mermer-100 py-bolum">
        <Container className="grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
          {/* Başlık bloğu geniş ekranda sorular kayarken yerinde durur */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="belir ust-etiket mb-3 text-granit-700">Merak edilenler</p>
            <h2 id="sss" className={headingClass}>Sık sorulanlar</h2>
            <p className="mt-4 max-w-prose text-lg">Sipariş, saatler ve teslimat hakkında en çok sorulanlar. Aradığınızı bulamazsanız WhatsApp’tan sorabilirsiniz.</p>
            <Button variant="whatsapp" href={buildAskLink('sitede bulamadığım bir konu')} icon={<WhatsAppIcon />} className="mt-8">
              WhatsApp’tan sorun
            </Button>
          </div>
          <Faq />
        </Container>
      </section>
    </>
  )
}
