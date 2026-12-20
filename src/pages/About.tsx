import Button from '../components/Button'
import Container from '../components/Container'
import Gallery from '../components/Gallery'
import Icon from '../components/Icon'
import PageHeader from '../components/PageHeader'
import VideoCard from '../components/VideoCard'
import { business, reviews } from '../data'
import { addressLine, directionsUrl } from '../lib/maps'
import { hoursText } from '../lib/open-status'

// Yalnızca logoda, tabelada, dükkânda ve yorumlarda görülen bilgiler. Ustalar ve aile hikâyesi işletmeden gelince eklenir.
const chapters = [
  { title: 'Tabelamızda', text: `Cephede “${business.brand.sign}” yazar. Köşede asılı yuvarlak tabela ise dilimlenmiş, ortası fıstıklı bir baklavadır.` },
  { title: 'Tezgâhımızda', text: 'Baklavalar tezgâhta tepsi tepsi durur. Yanında halka tatlısı ve tulumba, vitrinde raf raf yaş pastalar.' },
  { title: 'Bugün', text: `Halkalı’da iki adresteyiz: 1. Karadut Sokağı’nda ve ${business.branches[0].name}’da.` },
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
          <p className="mt-5 max-w-prose text-lg">Çavuşoğulları’nın kuruluş yılı {business.founded}. {business.brand.slogan}.</p>
        </div>
        <VideoCard
          name="dukkan-ici"
          alt="Pastanenin içi: yaş pastalar ve tatlılarla dolu aydınlık vitrin, üstünde altın harflerle baklava yazısı"
          sizes="(min-width: 768px) 28rem, 100vw"
          className="kemer mx-auto aspect-3/4 w-full max-w-md"
        />
      </Container>

      <Container className="pb-bolum">
        <ul className="grid gap-10 md:grid-cols-3">
          {chapters.map((c) => (
            <li key={c.title} className="belir border-t-2 border-altin-500 pt-5">
              <h3 className="text-2xl font-semibold">{c.title}</h3>
              <p className="mt-2 text-lg">{c.text}</p>
            </li>
          ))}
        </ul>
      </Container>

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
            <Button variant="ikincil" href="/lezzetlerimiz">Lezzetlere göz at</Button>
          </div>
        </Container>
      </section>
    </>
  )
}
