import CategoryCard from '../components/CategoryCard'
import Container from '../components/Container'
import PriceTable from '../components/PriceTable'
import Showcase from '../components/Showcase'
import { categories, products } from '../data'

export default function Menu() {
  return (
    <>
      <Showcase />
      <Container className="py-bolum">
        <h2 className="sr-only">Kategoriler</h2>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
          {categories.map((c, i) => (
            <li key={c.slug} className={i < 3 ? 'lg:col-span-2' : 'lg:col-span-3'}>
              <CategoryCard category={c} wide={i >= 3} />
            </li>
          ))}
        </ul>
        <h2 className="mt-16 mb-4 text-ara font-semibold">Fiyat listesi</h2>
        <PriceTable products={products} />
      </Container>
    </>
  )
}
