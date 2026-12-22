import { useId, useState } from 'react'
import { cakeSizes, occasions } from '../data'
import { saveDraft } from '../lib/cake-draft'
import { LIMITS } from '../lib/whatsapp'
import Button from './Button'
import CakeArt from './CakeArt'
import ChipGroup from './ChipGroup'
import Container from './Container'
import SectionHeading from './SectionHeading'

/** Ana sayfada özel gün pastası: seçtikçe değişen canlı pasta, seçimler forma taşınır */
export default function OccasionTeaser() {
  const id = useId()
  const [occasion, setOccasion] = useState(occasions.occasions[0])
  const [guests, setGuests] = useState(cakeSizes[0])
  const [inscription, setInscription] = useState('')
  // Telefonda seçimlerin arasında, geniş ekranda sağda: yazarken pasta hep görünür. Gizli olan display:none, ekran okuyucu bir kez duyar.
  const cake = (className: string) => (
    <div className={`pasta-tezgah kemer relative mx-auto ${className}`}>
      <CakeArt occasion={occasion} tiers={cakeSizes.indexOf(guests) + 1} inscription={inscription} className="size-full px-6 pt-8 pb-10 md:px-8 md:pt-16 md:pb-16" />
      <p className="ust-etiket absolute inset-x-0 bottom-4 justify-center text-altin-300 md:bottom-7">Taslak çizim</p>
    </div>
  )

  return (
    <section aria-labelledby="ozel-gun" className="bg-mermer-100 py-bolum">
      <Container className="grid items-center gap-10 md:grid-cols-[6fr_5fr] lg:gap-16">
        <div>
          <SectionHeading id="ozel-gun" label="Özel gün pastası" title="O günün pastası sizin anlattığınız gibi olsun." lead={<>{occasions.teaser} Seçtikçe pastanız burada şekillenir, fiyatını WhatsApp’ta konuşuruz.</>} />
          {/* Üç adım, aralarında ince çizgi */}
          <div className="mt-8 divide-y divide-mermer-300 border-y border-mermer-300">
            <div className="py-6"><ChipGroup step="01" columns={3} legend="Hangi gün için?" options={occasions.occasions.map((o) => ({ value: o, label: o }))} value={occasion} onChange={setOccasion} /></div>
            <div className="py-6"><ChipGroup step="02" legend="Kaç kişilik?" options={cakeSizes.map((s) => ({ value: s, label: s.replace(' kişilik', '') }))} value={guests} onChange={setGuests} /></div>
            <div className="py-6 md:hidden">{cake('aspect-square w-full max-w-80')}</div>
            <div className="py-6">
              <label htmlFor={`${id}-yazi`} className="mb-3 flex items-baseline gap-3 text-sm font-semibold">
                <span aria-hidden className="font-serif text-base font-zarif text-granit-700">03</span>
                Pastanın üzerine yazı
              </label>
              <input
                id={`${id}-yazi`}
                type="text"
                autoComplete="off"
                maxLength={LIMITS.inscription}
                value={inscription}
                onChange={(e) => setInscription(e.target.value)}
                placeholder={occasions.samples[occasions.occasions.indexOf(occasion)]}
                className="min-h-12 w-full max-w-md border-0 border-b border-granit-700 bg-transparent px-0 font-serif text-xl transition-[border-color] duration-(--dur-fast) placeholder:text-granit-700 placeholder:italic hover:border-granit-900"
              />
            </div>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button href="/ozel-gun-pastasi" onClick={() => saveDraft({ occasion, guests, inscription })}>Devamını anlatın</Button>
            <p className="text-sm text-granit-700">Teslim günü ve ayrıntılar bir sonraki adımda.</p>
          </div>
        </div>
        {/* Geniş ekranda ekran yüksekliğine sığar ve adımlar boyunca yerinde durur */}
        {cake('aspect-4/5 w-[min(100%,28rem,calc((100svh-8rem)*0.8))] max-md:hidden md:sticky md:top-24 md:self-start')}
      </Container>
    </section>
  )
}
