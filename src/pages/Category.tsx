import Button from '../components/Button'
import Container from '../components/Container'
import PageHeader from '../components/PageHeader'
import ProductCard from '../components/ProductCard'
import WhatsAppIcon from '../components/WhatsAppIcon'
import { groupsOf, pricesUpdatedAt, productsIn } from '../data'
import type { CategoryInfo } from '../data/types'
import { allergenNote } from '../lib/allergens'
import { formatMonth } from '../lib/format'
import { buildAskLink } from '../lib/whatsapp'

export default function Category({ category: c }: { category: CategoryInfo }) {
  const groups = groupsOf(productsIn(c.slug))
  return (
    <>
      <PageHeader title={c.name} trail={[{ to: '/lezzetlerimiz', label: 'Lezzetlerimiz' }]}>
        <p>{c.intro}</p>
      </PageHeader>
      <Container className="space-y-14 py-12">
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
          <Button variant="ikincil" href={buildAskLink(c.name.toLocaleLowerCase('tr'))} icon={<WhatsAppIcon />}>
            Aradığınızı bulamadınız mı? Sorun
          </Button>
        </div>
      </Container>
    </>
  )
}
