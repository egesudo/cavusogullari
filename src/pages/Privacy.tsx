import PageHeader from '../components/PageHeader'
import TextSections, { type Section } from '../components/TextSections'
import { business } from '../data'
import { formatMonth } from '../lib/format'
import { sellerLines } from '../lib/seller'

// security.md §6. Yayından önce avukat veya mali müşavir okumalı.
const sections: Section[] = [
  {
    title: 'Veri sorumlusu',
    text: '6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında veri sorumlusu:',
    list: sellerLines,
  },
  {
    title: 'Sitede ne toplanıyor?',
    text: 'Sitede üyelik, ödeme ve izleme çerezi yoktur. Sepete ve özel gün pastası formuna yazdıklarınız bize veya bir sunucuya gönderilmez, yalnızca WhatsApp’ta açılan mesaj metnine eklenir. Mesajı göndermeden önce değiştirebilir veya silebilirsiniz.',
  },
  {
    title: 'Cihazınızda saklananlar',
    text: 'Sepetinizdeki ürünler, varsa pasta yazısı ve animasyon tercihiniz yalnızca kendi tarayıcınızda saklanır. Sepeti boşaltınca ürünler silinir. Ad, not ve teslim zamanı saklanmaz, sayfayı kapatınca kaybolur. Açılış ekranını gördüğünüz bilgisi sekmeyi kapatınca silinir. Sitenin sayfaları ve görselleri de internetsiz açılabilmesi için cihazınızda tutulur, kişisel bilgi içermez. Tarayıcınızın site verilerini silerek hepsini kaldırabilirsiniz.',
  },
  {
    title: 'WhatsApp’tan yazarsanız',
    text: 'Mesajı gönderdiğinizde telefon numaranızı, WhatsApp adınızı ve mesajda yazdıklarınızı görürüz. Bu bilgileri siparişinizi hazırlamak, teslim etmek ve sorularınızı yanıtlamak için, sözleşmenin kurulması ve ifası ile yasal yükümlülüklerimiz kapsamında kullanırız. Alerji gibi sağlık bilgilerini yalnızca siparişiniz için gerekliyse yazın. WhatsApp, Meta şirketinin yurt dışı bağlantılı bir hizmetidir ve kendi gizlilik koşullarına tabidir.',
  },
  {
    title: 'Barındırma ve teknik kayıtlar',
    text: 'Sitenin barındırıldığı hizmet sağlayıcı, sayfaları size iletmek ve güvenliği sağlamak için IP adresi ve tarayıcı türü gibi bağlantı bilgilerini yurt dışındaki sunucularında işleyebilir. Bu kayıtları sizi tanımak veya reklam göstermek için kullanmayız.',
  },
  {
    title: 'Google Haritalar',
    text: 'Harita, siz “Haritayı göster” düğmesine basana kadar yüklenmez. Bastığınızda Google’a bağlanılır ve Google’ın gizlilik koşulları geçerli olur.',
  },
  {
    title: 'Instagram',
    text: 'Sitede Instagram’a ait kod veya izleyici yoktur. Instagram bağlantısına bastığınızda yeni sekmede Instagram açılır ve kendi gizlilik koşulları geçerli olur.',
  },
  {
    title: 'Haklarınız',
    text: 'KVKK’nın 11. maddesine göre bize başvurarak:',
    list: [
      'Kişisel verilerinizin işlenip işlenmediğini öğrenebilir, işlendiyse bilgi isteyebilirsiniz.',
      'İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenebilirsiniz.',
      'Yurt içinde veya yurt dışında kimlere aktarıldığını öğrenebilirsiniz.',
      'Eksik veya yanlış bilgilerin düzeltilmesini, kanundaki koşullarla silinmesini isteyebilirsiniz.',
      'Düzeltme ve silme işleminin, verinin aktarıldığı kişilere bildirilmesini isteyebilirsiniz.',
      'Yalnızca otomatik sistemlerle yapılan bir analiz sonucunda aleyhinize çıkan sonuca itiraz edebilirsiniz.',
      'Kanuna aykırı işleme nedeniyle zarara uğrarsanız zararın giderilmesini isteyebilirsiniz.',
    ],
  },
  {
    title: 'Nasıl başvurulur?',
    text: 'Yukarıdaki adrese yazılı olarak başvurabilir veya WhatsApp numaramızdan bize ulaşabilirsiniz.',
  },
]

export default function Privacy() {
  return (
    <>
      <PageHeader title="Gizlilik">
        <p>Sipariş bilgileriniz bu sitede toplanmaz, yalnızca sizin gönderdiğiniz WhatsApp mesajıyla bize ulaşır.</p>
      </PageHeader>
      <TextSections sections={sections} updated={formatMonth(business.updatedAt)} />
    </>
  )
}
