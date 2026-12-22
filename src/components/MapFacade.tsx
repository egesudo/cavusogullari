import { useState } from 'react'
import { business } from '../data'
import { mapsEmbedUrl } from '../lib/maps'
import Button from './Button'
import Icon from './Icon'
import Picture from './Picture'

/** Harita, ziyaretçi istemeden yüklenmez: o ana kadar Google'a istek gitmez (security.md §6). */
export default function MapFacade() {
  const [shown, setShown] = useState(false)
  return (
    <div className="relative min-h-72 overflow-hidden sm:min-h-96 rounded-card border border-mermer-300 bg-mermer-100">
      {shown ? (
        <iframe
          src={mapsEmbedUrl}
          title={`${business.name} konumu, Google Haritalar`}
          className="absolute inset-0 size-full"
        />
      ) : (
        <>
          <Picture
            name="dis-cephe-kose"
            alt="Pastanenin köşe cephesi ve asılı yuvarlak baklava tabelası"
            sizes="(min-width: 1024px) 36rem, 100vw"
            className="absolute inset-0 size-full object-cover object-[50%_35%]"
          />
          <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-granit-900 from-60% to-transparent p-6 pt-20 text-mermer-100">
            <Button icon={<Icon name="konum" />} onClick={() => setShown(true)}>
              Haritayı göster
            </Button>
            <p className="mt-3 text-sm">Harita açılınca Google Haritalar’a bağlanılır.</p>
          </div>
        </>
      )}
    </div>
  )
}
