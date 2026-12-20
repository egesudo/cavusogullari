import PageHeader from '../components/PageHeader'
import TextSections from '../components/TextSections'

// Faz 9'da security.md §6'ya göre tamamlanır (KVKK aydınlatma metni, veri sorumlusu bilgileri).
const sections = [
  {
    title: 'WhatsApp',
    text: 'Sipariş için yazdığınız bilgiler sunucumuza gönderilmez. Yalnızca WhatsApp’ta açılan mesaj metnine girer, göndermeden önce değiştirebilirsiniz.',
  },
  {
    title: 'Google Haritalar',
    text: 'Harita, siz “Haritayı göster” düğmesine basana kadar yüklenmez. Bastığınızda Google’a bağlanılır.',
  },
  {
    title: 'Cihazınızda saklanan tercih',
    text: 'Animasyonları durdurursanız bu tercih yalnızca kendi tarayıcınızda saklanır.',
  },
]

export default function Privacy() {
  return (
    <>
      <PageHeader title="Gizlilik">
        <p>Bu site kişisel verilerinizi toplamaz. Üyelik, form kaydı ve izleme çerezi yoktur.</p>
      </PageHeader>
      <TextSections sections={sections} />
    </>
  )
}
