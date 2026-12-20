import { business } from '../data'
import { placeOf } from '../lib/maps'
import Button from './Button'
import Icon from './Icon'
import OpenStatus from './OpenStatus'

/** Diğer şubeler: adres, o şubenin kendi saati ve yol tarifi. */
export default function BranchCard({ className = '' }: { className?: string }) {
  return business.branches.map((b) => {
    const { addressLine, directionsUrl, mapsUrl } = placeOf(b)
    return (
      <section key={b.id} aria-labelledby={b.id} className={`rounded-card border border-mermer-300 bg-white p-6 shadow-kart sm:p-8 ${className}`}>
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <div>
            <h2 id={b.id} className="text-2xl font-semibold">{b.name} şubemiz</h2>
            <p className="mt-1 text-lg">{b.invite}</p>
            <p className="mt-3 flex gap-2"><Icon name="konum" className="mt-0.5 size-5 text-yesil-700" /> {addressLine}</p>
            <p className="mt-2 flex gap-2"><Icon name="saat" className="mt-0.5 size-5 text-yesil-700" /> <OpenStatus hours={b.hours} /></p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Button variant="ikincil" href={directionsUrl} icon={<Icon name="yolTarifi" />}>
              Şubeye yol tarifi
            </Button>
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 font-semibold text-kirmizi-600 underline underline-offset-4 hover:no-underline">
              Google Haritalar’da aç <Icon name="disari" className="size-5" />
            </a>
          </div>
        </div>
      </section>
    )
  })
}
