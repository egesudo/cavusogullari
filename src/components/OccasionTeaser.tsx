import { useId, useState } from 'react'
import { cakeSizes, occasions } from '../data'
import { saveDraft } from '../lib/cake-draft'
import { LIMITS } from '../lib/whatsapp'
import Button from './Button'
import CakeArt from './CakeArt'
import ChipGroup from './ChipGroup'
import Container from './Container'

/** Ana sayfada özel gün pastası: seçtikçe değişen canlı pasta, seçimler forma taşınır */
export default function OccasionTeaser() {
  const id = useId()
  const [occasion, setOccasion] = useState(occasions.occasions[0])
  const [guests, setGuests] = useState(cakeSizes[0])
  const [inscription, setInscription] = useState('')
  // Telefonda seçimlerin arasında, geniş ekranda sağda: yazarken pasta hep görünür. Gizli olan display:none, ekran okuyucu bir kez duyar.
  const cake = (className: string) => (
    <div className={`pasta-tezgah kemer mx-auto w-full ${className}`}>
      <CakeArt occasion={occasion} tiers={cakeSizes.indexOf(guests) + 1} inscription={inscription} className="size-full px-4 pt-8 pb-3 md:pt-14 md:pb-6" />
    </div>
  )

  return (
    <section aria-labelledby="ozel-gun" className="bg-mermer-100 py-bolum">
      <Container className="grid items-center gap-10 md:grid-cols-[6fr_5fr] lg:gap-16">
        <div>
          <p className="belir ust-etiket mb-3 text-granit-700">Özel gün pastası</p>
          <h2 id="ozel-gun" className="belir text-h2 font-zarif">O günün pastası sizin anlattığınız gibi olsun.</h2>
          <p className="mt-5 max-w-prose text-lg">
            {occasions.teaser} Günü ve kişi sayısını seçin, üzerine yazılacak sözü yazın, pasta burada şekillensin. Fiyatı WhatsApp’ta konuşalım.
          </p>
          <div className="mt-8 space-y-6">
            <ChipGroup legend="Hangi gün için?" options={occasions.occasions.map((o) => ({ value: o, label: o }))} value={occasion} onChange={setOccasion} />
            <ChipGroup legend="Kaç kişilik?" options={cakeSizes.map((s) => ({ value: s, label: s.replace(' kişilik', '') }))} value={guests} onChange={setGuests} />
            {cake('aspect-square max-w-72 md:hidden')}
            <div>
              <label htmlFor={`${id}-yazi`} className="mb-2 block text-sm font-semibold">Pastanın üzerine yazı</label>
              <input
                id={`${id}-yazi`}
                type="text"
                autoComplete="off"
                maxLength={LIMITS.inscription}
                value={inscription}
                onChange={(e) => setInscription(e.target.value)}
                placeholder={occasions.samples[occasions.occasions.indexOf(occasion)]}
                className="min-h-12 w-full max-w-md rounded-xl border-2 border-granit-700 bg-white px-4"
              />
            </div>
          </div>
          <Button href="/ozel-gun-pastasi" onClick={() => saveDraft({ occasion, guests, inscription })} className="mt-8">Devamını anlatın</Button>
        </div>
        {cake('aspect-4/5 max-w-md max-md:hidden')}
      </Container>
    </section>
  )
}
