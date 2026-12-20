import { Link } from 'react-router-dom'
import { productsIn } from '../data'
import type { CategoryInfo } from '../data/types'
import { buildAskLink } from '../lib/whatsapp'
import Icon from './Icon'
import Picture from './Picture'
import SliceReveal from './SliceReveal'
import WhatsAppIcon from './WhatsAppIcon'

interface Props {
  category: CategoryInfo
  /** Geniş kart: görsel solda, metin sağda */
  wide?: boolean
}

/** Tepsi kartı. Fiyatı henüz olmayan kategori (Baklava) sayfaya değil WhatsApp'a gider. */
export default function CategoryCard({ category: c, wide = false }: Props) {
  const published = productsIn(c.slug).length > 0
  const cls = `group flex h-full flex-col overflow-hidden rounded-card border border-mermer-300 bg-white shadow-kart transition-[transform,translate,scale,box-shadow] duration-(--dur-base) ease-out hover:-translate-y-1 hover:shadow-kart-ust active:scale-99 motion-reduce:transform-none ${wide ? 'lg:flex-row' : ''}`
  const content = (
    <>
      <SliceReveal className={`overflow-hidden ${wide ? 'lg:w-1/2 lg:shrink-0' : ''}`}>
        <Picture
          name={c.image}
          alt={c.imageAlt}
          sizes="(min-width: 1024px) 22rem, (min-width: 640px) 45vw, 75vw"
          className="aspect-4/5 size-full object-cover transition-transform duration-(--dur-slow) ease-out group-hover:scale-104 motion-reduce:transform-none"
        />
      </SliceReveal>
      <div className={`flex flex-1 flex-col p-5 ${wide ? 'lg:justify-center lg:p-8' : ''}`}>
        <h3 className="text-2xl font-semibold">{c.name}</h3>
        <p className="mt-1">{c.teaser}</p>
        <span className={`inline-flex items-center gap-2 pt-4 font-semibold text-kirmizi-600 group-hover:underline ${wide ? 'max-lg:mt-auto' : 'mt-auto'}`}>
          {published ? (
            <>Çeşitleri gör <Icon name="sagOk" className="size-5 transition-transform duration-(--dur-base) ease-out group-hover:translate-x-1 motion-reduce:transform-none" /></>
          ) : (
            <><WhatsAppIcon className="size-5" /> Çeşit ve fiyat sorun</>
          )}
        </span>
      </div>
    </>
  )
  return published ? (
    <Link to={`/lezzetlerimiz/${c.slug}`} className={cls}>{content}</Link>
  ) : (
    <a href={buildAskLink(`${c.name.toLocaleLowerCase('tr')} çeşitleri ve fiyatları`)} target="_blank" rel="noopener noreferrer" className={cls}>
      {content}
    </a>
  )
}
