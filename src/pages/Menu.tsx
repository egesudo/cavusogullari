import CategoryCard from '../components/CategoryCard'
import Container from '../components/Container'
import PageHeader from '../components/PageHeader'
import PriceTable from '../components/PriceTable'
import { categories, products } from '../data'

export default function Menu() {
  return (
    <>
      <PageHeader title="Lezzetlerimiz">
        <p>Yaş pasta boya, sütlü tatlılar adede, diğer ürünler gramaja göre fiyatlanır. Siparişinizi WhatsApp’tan verip pastaneden teslim alabilir veya paket servis için sorabilirsiniz.</p>
      </PageHeader>
      <Container className="py-bolum">
        <h2 className="sr-only">Kategoriler</h2>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
          {categories.map((c, i) => (
            <li key={c.slug} className={i < 3 ? 'lg:col-span-2' : 'lg:col-span-3'}>
              <CategoryCard category={c} wide={i >= 3} />
            </li>
          ))}
        </ul>
        <h2 className="mt-16 mb-4 text-3xl font-semibold">Fiyat listesi</h2>
        <PriceTable products={products} />
      </Container>
    </>
  )
}
