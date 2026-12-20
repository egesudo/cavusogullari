import PageHeader from '../components/PageHeader'
import TextSections, { type Section } from '../components/TextSections'
import { business, photoNote } from '../data'
import { allergenNote } from '../lib/allergens'
import { formatMonth } from '../lib/format'
import { hoursText } from '../lib/open-status'
import { sellerLines } from '../lib/seller'

// security.md §8. Yayından önce avukat veya mali müşavir okumalı.
const sections: Section[] = [
  {
    title: 'Satıcı',
    text: 'Siparişleri hazırlayan ve teslim eden işletme:',
    list: sellerLines,
  },
  {
    title: 'Sipariş nasıl kesinleşir?',
    text: 'Siteden hazırlanan mesaj bir taleptir. Siparişiniz, ürünleri, tutarı ve teslim zamanını WhatsApp’ta karşılıklı onayladığımızda kesinleşir.',
  },
  {
    title: 'Fiyatlar',
    text: `Fiyatlar Türk lirası cinsindendir ve KDV dahildir. Sepetteki toplam tahminidir, son tutar onaydan önce WhatsApp’ta bildirilir.${photoNote ? ` ${photoNote}` : ''}`,
  },
  {
    title: 'Ödeme',
    text: 'Sitede ödeme alınmaz ve kart bilgisi istenmez. Ödeme şekli sipariş onaylanırken bildirilir.',
  },
  {
    title: 'Teslim',
    text: `Siparişinizi onaylanan gün ve saatte pastaneden teslim alabilirsiniz. Paket servis de var: bölgeyi, ücreti ve teslim süresini sipariş onaylanmadan önce WhatsApp’ta bildiririz. ${hoursText} arası açığız.`,
  },
  {
    title: 'İptal ve değişiklik',
    text: 'Siparişinizi değiştirmek veya iptal etmek isterseniz en kısa sürede WhatsApp’tan yazın ya da telefonla arayın.',
  },
  {
    title: 'Cayma hakkı',
    text: 'Mesafeli Sözleşmeler Yönetmeliği’nin 15. maddesine göre çabuk bozulabilen ürünlerde ve üzerine yazı yazılan pasta gibi isteğinize göre hazırlanan ürünlerde cayma hakkı kullanılamaz. Ürün ayıplı veya siparişinizden farklıysa yasal haklarınız saklıdır, hemen bize haber verin.',
  },
  {
    title: 'Alerjenler',
    text: allergenNote,
  },
  {
    title: 'Şikâyet ve başvuru',
    text: 'Önce bize ulaşırsanız birlikte çözmeye çalışırız. Dilerseniz Ticaret Bakanlığı’nın belirlediği parasal sınırlar içinde Tüketici Hakem Heyeti’ne veya Tüketici Mahkemesi’ne başvurabilirsiniz.',
  },
]

export default function OrderInfo() {
  return (
    <>
      <PageHeader title="Sipariş bilgilendirme">
        <p>Siparişler WhatsApp’tan alınır. Pastaneden teslim alabilir veya paket servis için sorabilirsiniz.</p>
      </PageHeader>
      <TextSections sections={sections} updated={formatMonth(business.updatedAt)} />
    </>
  )
}
