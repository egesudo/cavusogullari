import Button from '../components/Button'
import Container from '../components/Container'
import PageHeader from '../components/PageHeader'
import Picture from '../components/Picture'
import PriceTable from '../components/PriceTable'
import WhatsAppIcon from '../components/WhatsAppIcon'
import { productsIn } from '../data'
import type { CategoryInfo } from '../data/types'
import { buildAskLink } from '../lib/whatsapp'

export default function Category({ category: c }: { category: CategoryInfo }) {
  return (
    <>
      <PageHeader title={c.name} trail={[{ to: '/lezzetlerimiz', label: 'Lezzetlerimiz' }]}>
        <p>{c.intro}</p>
      </PageHeader>
      <Container className="grid items-start gap-10 py-bolum md:grid-cols-[2fr_3fr]">
        <Picture name={c.image} alt={c.imageAlt} sizes="(min-width: 768px) 28rem, 100vw" className="w-full rounded-card border border-altin-500" />
        <div>
          <h2 className="mb-4 text-3xl font-semibold">Fiyatlar</h2>
          <PriceTable products={productsIn(c.slug)} />
          <Button variant="whatsapp" href={buildAskLink(c.name.toLocaleLowerCase('tr'))} icon={<WhatsAppIcon />} className="mt-8">
            WhatsApp’tan sor
          </Button>
        </div>
      </Container>
    </>
  )
}
