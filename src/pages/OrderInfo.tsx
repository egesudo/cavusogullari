import PageHeader from '../components/PageHeader'
import TextSections from '../components/TextSections'

// Faz 9'da security.md §8'e göre tamamlanır (iptal, cayma hakkı istisnaları, satıcı bilgileri).
const sections = [
  {
    title: 'Sipariş nasıl kesinleşir?',
    text: 'Siteden hazırlanan mesaj bir taleptir. Siparişiniz WhatsApp’ta netleşir. Nihai tutar ve hazırlık süresi orada teyit edilir.',
  },
  {
    title: 'Fiyatlar',
    text: 'Sitedeki fiyatlar Türk lirası cinsindendir ve KDV dahildir. Sitede gördüğünüz toplam, tahmini tutardır.',
  },
  {
    title: 'Teslim',
    text: 'Şimdilik yalnızca gel-al hizmeti veriyoruz. Siparişinizi pastaneden teslim alabilirsiniz.',
  },
  {
    title: 'Alerjenler',
    text: 'Ürünlerimiz süt, gluten, yumurta, fındık, fıstık ve susam içerebilir veya bu maddelerle aynı ortamda üretilebilir. Alerjiniz varsa sipariş verirken mutlaka belirtin.',
  },
]

export default function OrderInfo() {
  return (
    <>
      <PageHeader title="Sipariş bilgilendirme">
        <p>Siparişler WhatsApp’tan alınır ve pastaneden teslim edilir.</p>
      </PageHeader>
      <TextSections sections={sections} />
    </>
  )
}
