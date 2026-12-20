import Button from '../components/Button'
import Container from '../components/Container'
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
const [meydan] = business.branches
const day = [
  { time: meydan.hours.opens, title: 'Meydan uyanır', text: `${meydan.name} şubemiz günün ilk müşterisine kapısını açar.` },
  { time: business.hours.opens, title: 'Vitrin ışıklanır', text: 'Karadut Sokağı’nda raflarda yaş pastalar, tezgâhta tepsi tepsi baklava sizi bekler.' },
  { time: 'Gün boyu', title: 'Çayı da koyarız', text: 'Ayaküstü uğrayana bile bir çay, yanına küçük bir ikram.' },
  { time: business.hours.closes, title: 'Son dilim', text: 'Gece yarısı ışıkları kapatırız. Ertesi gün yine buradayız.' },
]
const quote = reviews.find((r) => r.id === 'r5')!

export default function About() {
  return (
    <>
      <PageHeader title="Hikâyemiz">
        <p>{business.name}, {addressLine} adresinde hizmet veren bir pastanedir. {hoursText} arası açıktır.</p>
      </PageHeader>

      <Container className="grid items-center gap-12 py-bolum md:grid-cols-[6fr_5fr] lg:gap-20">
        <div>
          <p className="font-serif text-[clamp(5.5rem,19vw,13rem)] leading-[0.85] font-semibold tracking-tight">{business.founded}</p>
          <h2 className="mt-8 text-h2 font-semibold">Logomuzdaki defnenin arasında bu yıl yazar.</h2>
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
            <h2 id="usta" className="belir text-h2 font-semibold">Kutu kapanmadan usta bir kez daha bakar.</h2>
            <div className="mt-5 max-w-prose space-y-4 text-lg">
              <p>Önlüğün yakası kırmızı, kolu yeşildir. Logomuzun renkleri, işin başındakinin üstünde durur.</p>
              <p>Dilimler kutuya yan yana, sıkı sıkı dizilir. Acele etmeyiz, çünkü o kutu birazdan bir bayram sofrasına, bir kız istemeye ya da içten bir teşekküre gidecek.</p>
              <p>Siz kapağı açınca ilk gördüğünüz şey özen olsun isteriz. {business.brand.slogan} dediğimiz tam olarak bu.</p>
            </div>
            <Button variant="whatsapp" href={buildAskLink('baklava çeşitleri')} icon={<WhatsAppIcon />} className="mt-8">Baklava çeşitlerini sorun</Button>
          </div>
        </Container>
      </section>

      <section aria-labelledby="gun" className="py-bolum">
        <Container>
          <h2 id="gun" className="belir text-h2 font-semibold">Bizde bir gün</h2>
          <ol className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {day.map((d) => (
              <li key={d.title} className="belir border-t-2 border-altin-500 pt-5">
                <p className="font-serif text-3xl font-semibold">{d.time}</p>
                <h3 className="mt-3 text-xl font-semibold">{d.title}</h3>
                <p className="mt-1 text-lg">{d.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <div className="relative overflow-hidden bg-granit-900 py-bolum text-mermer-100">
        <div aria-hidden className="dilim-desen absolute inset-0 text-altin-500 opacity-15" />
        <Container className="relative">
          <figure className="mx-auto max-w-4xl text-center">
            <blockquote className="belir font-serif text-h2 text-altin-300">“{quote.text}”</blockquote>
            <figcaption className="mt-6 text-lg">{quote.author}, Google yorumu</figcaption>
          </figure>
        </Container>
      </div>

      <section aria-labelledby="kareler" className="py-bolum">
        <Container>
          <h2 id="kareler" className="belir text-h2 font-semibold">Dükkândan kareler</h2>
          <p className="mt-3 mb-8 max-w-prose text-lg">Hepsi kendi dükkânımızdan. Büyütmek için dokunun.</p>
          <Gallery />
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href={directionsUrl} icon={<Icon name="yolTarifi" />}>Yol tarifi al</Button>
            <Button variant="ikincil" href="/ozel-gun-pastasi">Özel gün pastası</Button>
          </div>
        </Container>
      </section>
    </>
  )
}
