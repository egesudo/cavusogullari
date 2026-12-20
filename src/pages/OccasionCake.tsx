import CakeRequest from '../components/CakeRequest'
import Container from '../components/Container'
import PageHeader from '../components/PageHeader'
import { cakeSizes } from '../data'

const sizes = new Intl.ListFormat('tr').format(cakeSizes.slice(0, -1).map((s) => s.replace(' kişilik', '')))

export default function OccasionCake() {
  return (
    <>
      <PageHeader title="Özel gün pastası">
        <p>Doğum günü, nişan ve düğün pastaları hazırlıyoruz. Yaş pastalarımız {sizes} kişiliktir, üzerine istediğiniz yazı yazılır. Daha kalabalıksanız onu da WhatsApp’ta konuşalım.</p>
      </PageHeader>
      <Container className="py-12 sm:py-bolum"><CakeRequest /></Container>
    </>
  )
}
