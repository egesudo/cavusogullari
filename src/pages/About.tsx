import Button from '../components/Button'
import Container from '../components/Container'
import DayTimeline from '../components/DayTimeline'
import Gallery from '../components/Gallery'
import Icon from '../components/Icon'
import PageHeader from '../components/PageHeader'
import Picture from '../components/Picture'
import VideoCard from '../components/VideoCard'
import WhatsAppIcon from '../components/WhatsAppIcon'
import { business, reviews } from '../data'
import { addressLine, directionsUrl } from '../lib/maps'
import { hoursText } from '../lib/open-status'
import { buildAskLink } from '../lib/whatsapp'

// Hikâye logo, tabela, dükkân ve yorumlardaki bilgilerle anlatılır. Kişi adı ve aile geçmişi işletme vermeden yazılmaz.
const quote = reviews.find((r) => r.id === 'r5')!

export default function About() {
  return (
    <>
      <PageHeader title="Hikâyemiz">
        <p>{business.name}, {addressLine} adresinde hizmet veren bir pastanedir. {hoursText} arası açıktır.</p>
      </PageHeader>

      <Container className="grid items-center gap-12 py-bolum md:grid-cols-[6fr_5fr] lg:gap-20">
        <div>
          <p className="font-serif text-yil leading-[0.85] font-zarif tracking-tight">{business.founded}</p>
          <h2 className="mt-8 text-h2 font-zarif">Logomuzdaki defnenin arasında bu yıl yazar.</h2>
          <div className="mt-5 max-w-prose space-y-4 text-lg">
            <p>Çavuşoğulları’nın hikâyesi {business.founded}’te başladı. Tabelamızdaki “Gaziantepli” sözü de boşuna durmaz: bizim için baklava, tatlıdan önce memlekettir.</p>
            <p>Vitrinimizde baklavanın yanında yaş pastalar, ekler ve sütlü tatlılar da var. Hepsinin tarifi ayrı, ama kuralı bir: kapıdan giren misafirdir.</p>
            <p>Bugün Halkalı’da iki adresteyiz. Kimi doğum günü pastasını almaya gelir, kimi akşam çayına yarım kilo baklava. Kimi de yalnızca selam verir, ona da yerimiz var.</p>
          </div>
        </div>
        <VideoCard
          name="dukkan-ici"
          alt="Pastanenin içi: yaş pastalar ve tatlılarla dolu aydınlık vitrin, üstünde altın harflerle baklava yazısı"
          sizes="(min-width: 768px) 28rem, 100vw"
          className="kemer mx-auto aspect-3/4 w-full max-w-md"
        />
      </Container>

      <section aria-labelledby="usta" className="bg-mermer-100 py-bolum">
        <Container className="grid items-center gap-10 md:grid-cols-[5fr_6fr] lg:gap-20">
          <Picture
            name="usta"
            alt="Beyaz önlüklü ustamız altın mozaikli tezgâhın başında, elinde açık bir baklava kutusu tutuyor"
            sizes="(min-width: 768px) 28rem, 92vw"
            className="mx-auto aspect-3/4 w-full max-w-md rounded-card object-cover shadow-kart-ust"
          />
          <div>
            <p className="belir ust-etiket mb-3 text-granit-700">Ustalık</p>
            <h2 id="usta" className="belir text-h2 font-zarif">Kutu kapanmadan usta bir kez daha bakar.</h2>
            <div className="mt-5 max-w-prose space-y-4 text-lg">
              <p>Önlüğün yakası kırmızı, kolu yeşildir. Logomuzun renkleri, işin başındakinin üstünde durur.</p>
              <p>Dilimler kutuya yan yana, sıkı sıkı dizilir. Acele etmeyiz, çünkü o kutu birazdan bir bayram sofrasına, bir kız istemeye ya da içten bir teşekküre gidecek.</p>
              <p>Siz kapağı açınca ilk gördüğünüz şey özen olsun isteriz. {business.brand.slogan} dediğimiz tam olarak bu.</p>
            </div>
            <Button variant="whatsapp" href={buildAskLink('baklava çeşitleri')} icon={<WhatsAppIcon />} className="mt-8">Baklava çeşitlerini sorun</Button>
          </div>
        </Container>
      </section>

      <DayTimeline />

      <section aria-labelledby="kareler" className="relative overflow-clip bg-granit-900 py-bolum text-mermer-100">
        <div aria-hidden className="dilim-desen absolute inset-0 text-altin-500 opacity-15" />
        <Container className="relative">
          <p className="belir ust-etiket mb-3 text-altin-300">Dükkândan</p>
          <h2 id="kareler" className="belir text-h2 font-zarif text-altin-300">Dükkândan kareler</h2>
          <p className="mt-3 mb-10 max-w-prose text-lg">Hepsi kendi dükkânımızdan. Büyütmek için dokunun.</p>
          <Gallery />
        </Container>
      </section>

      <Container className="py-bolum text-center">
        <figure className="mx-auto max-w-4xl">
          <blockquote className="belir font-serif text-h2">“{quote.text}”</blockquote>
          <figcaption className="mt-6 text-lg">{quote.author}, Google yorumu</figcaption>
        </figure>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button href={directionsUrl} icon={<Icon name="yolTarifi" />}>Yol tarifi al</Button>
          <Button variant="ikincil" href="/ozel-gun-pastasi">Özel gün pastası</Button>
        </div>
      </Container>
    </>
  )
}
