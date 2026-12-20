import { Link } from 'react-router-dom'
import Button from '../components/Button'
import CategoryNav from '../components/CategoryNav'
import Container from '../components/Container'
import PageHeader from '../components/PageHeader'
import ProductCard from '../components/ProductCard'
import WhatsAppIcon from '../components/WhatsAppIcon'
import { groupsOf, photoNote, pricesUpdatedAt, productsIn } from '../data'
import type { CategoryInfo } from '../data/types'
import { allergenNote } from '../lib/allergens'
import { formatMonth } from '../lib/format'
import { formatPrice, optionsOf } from '../lib/pricing'
import { buildAskLink } from '../lib/whatsapp'

export default function Category({ category: c }: { category: CategoryInfo }) {
  const items = productsIn(c.slug)
  const groups = groupsOf(items)
  const lowest = Math.min(...items.flatMap((p) => optionsOf(p.pricing).map((o) => o.price)))
  return (
    <>
      <PageHeader title={c.name} trail={[{ to: '/lezzetlerimiz', label: 'Lezzetlerimiz' }]}>
        <p>{c.intro} {items.length} çeşit arasından seçebilirsiniz, en düşük fiyat {formatPrice(lowest)}.</p>
      </PageHeader>
      <Container className="space-y-10 py-8 sm:space-y-12 sm:py-10">
        <CategoryNav />
        {c.slug === 'yas-pasta' && (
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 rounded-card bg-mermer-100 p-6 sm:px-8">
            <div>
              <h2 className="text-2xl font-semibold">Özel bir gün mü var?</h2>
              <p className="mt-1">Günü, kişi sayısını ve yazıyı seçin, size özel pastayı konuşalım.</p>
            </div>
            <Button variant="ikincil" href="/ozel-gun-pastasi">Özel gün pastası</Button>
          </div>
        )}
        {groups.map(([group, items]) => (
          <section key={group} aria-label={group}>
            <h2 className={groups.length > 1 ? 'mb-6 text-3xl font-semibold' : 'sr-only'}>{groups.length > 1 ? group : 'Çeşitler'}</h2>
            <ul className="grid gap-5 md:grid-cols-2">
              {items.map((p) => (
                <li key={p.id}><ProductCard product={p} compact /></li>
              ))}
            </ul>
          </section>
        ))}
        <div className="max-w-prose space-y-4">
          <p>Fiyatlar KDV dahildir. Son güncelleme: {formatMonth(pricesUpdatedAt)}</p>
          <p>{allergenNote}</p>
          {photoNote && <p>{photoNote}</p>}
          <p><Link to="/siparis-bilgilendirme" className="inline-flex min-h-11 items-center font-semibold text-kirmizi-600 underline underline-offset-4">Sipariş ve teslim bilgileri</Link></p>
          <Button variant="ikincil" href={buildAskLink(c.name.toLocaleLowerCase('tr'))} icon={<WhatsAppIcon />}>
            Aradığınızı bulamadınız mı? Sorun
          </Button>
        </div>
      </Container>
    </>
  )
}
