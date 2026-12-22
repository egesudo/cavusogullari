import BranchCard from '../components/BranchCard'
import Button from '../components/Button'
import CategoryCard from '../components/CategoryCard'
import Container from '../components/Container'
import Faq from '../components/Faq'
import Hero from '../components/Hero'
import Icon, { type IconName } from '../components/Icon'
import InstagramStrip from '../components/InstagramStrip'
import MapFacade from '../components/MapFacade'
import OccasionTeaser from '../components/OccasionTeaser'
import OpenSign from '../components/OpenSign'
import ProductCard from '../components/ProductCard'
import ReviewMarquee from '../components/ReviewMarquee'
import SectionHeading from '../components/SectionHeading'
import SyrupDrip from '../components/SyrupDrip'
import VideoCard from '../components/VideoCard'
import WhatsAppIcon from '../components/WhatsAppIcon'
import { business, categories, photoNote, products } from '../data'
import { formatMonth } from '../lib/format'
import { addressLine, directionsUrl } from '../lib/maps'
import { hoursText } from '../lib/open-status'
import { buildAskLink } from '../lib/whatsapp'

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
          <SectionHeading id="tepsiler" label="Lezzetlerimiz" title="Beş tepsi, beş lezzet" />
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
          <SectionHeading id="one-cikanlar" label="Vitrinden" title="Öne çıkanlar" lead="Müşteri yorumlarında adı geçen yaş pasta, soğuk baklava ve eklerden birer çeşit. Miktarı seçin, sepete ekleyin." />
          {/* Telefonda yana kaydırılır: sonraki kartın ucu görünür, sayfa üç kart boyu uzamaz */}
          <ul className="mt-8 grid gap-6 max-sm:-mx-5 max-sm:flex max-sm:snap-x max-sm:snap-mandatory max-sm:scroll-px-5 max-sm:gap-4 max-sm:overflow-x-auto max-sm:px-5 max-sm:pb-3 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => (
              <li key={p.id} className="max-sm:w-[82vw] max-sm:shrink-0 max-sm:snap-start"><ProductCard product={p} /></li>
            ))}
          </ul>
          {photoNote && <p className="mt-6 text-sm">{photoNote}</p>}
        </Container>
      </section>

      <section aria-labelledby="nasil" className="py-bolum">
        <Container>
          <SectionHeading id="nasil" label="Sipariş" title="Nasıl sipariş verilir?" />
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
            className="mx-auto aspect-square w-full max-w-md rounded-card border border-altin-500 md:aspect-4/5"
          />
          <div>
            <SectionHeading id="tezgah" label="Ustalık" title="Tepsiden tezgâha" dark lead="Baklavalar tezgâhta tepsi tepsi durur. Günün çeşitlerini ve fiyatlarını WhatsApp’tan sorabilirsiniz." />
            <Button variant="whatsapp" href={buildAskLink('baklava çeşitleri ve fiyatları')} icon={<WhatsAppIcon />} className="mt-8">
              Baklava çeşitlerini sorun
            </Button>
          </div>
          {/* Instagram aynı koyu bölümde: tepsiler hem tezgâhta hem paylaşımlarda */}
          <InstagramStrip className="mt-6 md:col-span-2" />
        </Container>
      </section>

      <section aria-labelledby="ruh" className="py-bolum">
        <Container className="grid items-center gap-12 md:grid-cols-[5fr_6fr]">
          <VideoCard
            name="dukkan-ici"
            alt="Pastanenin içi: yaş pastalar ve tatlılarla dolu aydınlık vitrin"
            sizes="(min-width: 768px) 28rem, 100vw"
            className="kemer mx-auto aspect-square w-full max-w-md md:aspect-3/4"
          />
          <div>
            <SectionHeading id="ruh" label="Pastanemiz" title="İçeri buyurun" lead="Pastanemizi en iyi misafirlerimiz anlatıyor." />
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
        {/* Yorumlar aynı bölümde: pastaneyi misafirler anlatır */}
        <Container className="mt-14 sm:mt-20">
          <h3 className="belir ust-etiket mb-6 text-granit-700">Misafirlerimizden</h3>
        </Container>
        <ReviewMarquee />
      </section>

      <section aria-labelledby="konum" className="py-bolum">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading id="konum" label="Bize uğrayın" title="Konum ve saatler" lead={<>{business.name}, {addressLine} adresindedir.</>} />
            <div className="mt-6"><OpenSign /></div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={directionsUrl} icon={<Icon name="yolTarifi" />}>Yol tarifi al</Button>
              <Button variant="ikincil" href={`tel:${business.phone}`} icon={<Icon name="telefon" />}>{business.phoneDisplay}</Button>
            </div>
          </div>
          {/* Telefonda harita yok: yol tarifi ve telefon düğmesi yeter, harita İletişim sayfasında */}
          <div className="max-md:hidden"><MapFacade /></div>
          <BranchCard className="lg:col-span-2" />
        </Container>
      </section>

      <section aria-labelledby="sss" className="bg-mermer-100 py-bolum">
        <Container className="grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
          {/* Başlık bloğu geniş ekranda sorular kayarken yerinde durur */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading id="sss" label="Merak edilenler" title="Sık sorulanlar" lead="Sipariş, saatler ve teslimat hakkında en çok sorulanlar. Aradığınızı bulamazsanız WhatsApp’tan sorabilirsiniz." />
            <Button variant="whatsapp" href={buildAskLink('sitede bulamadığım bir konu')} icon={<WhatsAppIcon />} className="mt-8">
              WhatsApp’tan sorun
            </Button>
          </div>
          <Faq first={4} />
        </Container>
      </section>
    </>
  )
}
