import { occasions, photoNote } from '../data'
import Button from './Button'
import Container from './Container'
import Picture from './Picture'

/** Ana sayfada özel gün pastası çağrısı */
export default function OccasionTeaser() {
  return (
    <section aria-labelledby="ozel-gun" className="bg-mermer-100 py-bolum">
      <Container className="grid items-center gap-10 md:grid-cols-[5fr_6fr] lg:gap-20">
        <div>
          <h2 id="ozel-gun" className="belir text-h2 font-semibold">O günün pastası sizin anlattığınız gibi olsun.</h2>
          <p className="mt-5 max-w-prose text-lg">
            {occasions.teaser} Günü ve kişi sayısını seçin, üzerine ne yazılacağını söyleyin. Fiyatı WhatsApp’ta konuşalım.
          </p>
          <Button href="/ozel-gun-pastasi" className="mt-8">Pastanızı anlatın</Button>
        </div>
        <figure>
          <div className="kemer mx-auto aspect-3/4 w-full max-w-md shadow-kart-ust">
            <Picture name="urun-beyaz-inci-pasta" alt="Beyaz çikolata rulolarıyla kaplı, kurdeleli beyaz yaş pasta" sizes="(min-width: 768px) 28rem, 92vw" className="size-full object-cover" />
          </div>
          {photoNote && <figcaption className="mt-3 text-center text-sm">{photoNote}</figcaption>}
        </figure>
      </Container>
    </section>
  )
}
