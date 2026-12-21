# Mimari: Çavuşoğulları Pastahanesi Web Sitesi

**Sürüm:** taslak v1 · **Tarih:** 20 Aralık 2026
**Kaynak:** İşletme ve Yorum Raporu (PDF) · **İlgili dosyalar:** `ui-ux.md`, `seo-geo.md`, `security.md`, `plan.md`, `insa.md`

## 1. Amaç ve sınırlar

- **Amaç:** Ziyaretçiyi ürün kataloğu, görseller ve işletme bilgisiyle bilgilendirmek, resmiyet ve güven vermek, siparişi WhatsApp Business'a taşımak.
- **Kapsam dışı (V1):** backend, veritabanı, üyelik, online ödeme, API anahtarı veya fatura gerektiren servisler, 3D ve ağır efektler.

## 2. Teknik kararlar

| Konu | Karar | Gerekçe |
|---|---|---|
| Çatı | Vite + React + TypeScript | Hızlı, tanıdık yığın |
| Stil | Tailwind CSS v4 + CSS değişkenleri | Tasarım tokenları tek yerde |
| Render | Statik prerender (`vite-react-ssg`) | İçerik ilk HTML'de olur. Yapay zekâ botlarının çoğu JS çalıştırmaz. Alternatif: Astro |
| Yönlendirme | React Router | Çok sayfalı yapı |
| Veri | `src/data/*.json` + TS tipleri | Backend yok, tek doğruluk kaynağı |
| Sepet | Zustand + `localStorage` | Sunucu gerekmez |
| Harita | API anahtarsız Google Maps iframe, tıklayınca yüklenen kapak (facade) | Fatura yok, gizlilik ve hız kazancı |
| Font | Self-host (woff2, latin + latin-ext) | Dış istek yok, Türkçe karakter desteği |
| Hosting | Vercel | Statik çıktı (`dist/`), güvenlik başlıkları ve ayarlar `vercel.json` içinde |

## 3. Sayfa haritası

| Yol | Sayfa | Not |
|---|---|---|
| `/` | Ana sayfa | Bölüm sırası `ui-ux.md` içinde |
| `/lezzetlerimiz` | Katalog özeti | Dönen vitrin (`Showcase.tsx`, ürünler `showcase.json`), kategori kartları, fiyat listesi |
| `/lezzetlerimiz/yas-pasta` | Yaş Pasta | Asıl SEO sayfası |
| `/lezzetlerimiz/kuru-pasta` | Kuru Pasta | |
| `/lezzetlerimiz/sutlu-tatlilar` | Sütlü Tatlılar | |
| `/lezzetlerimiz/tatlilar-ekler` | Tatlılar & Ekler | Soğuk Lezzetler (soğuk baklava), Ekler, İbiza |
| `/lezzetlerimiz/baklava` | Baklava | Tepsi baklavalar. Çeşit ve fiyat gelene kadar yayınlanmaz |
| `/ozel-gun-pastasi` | Özel gün pastası | Gün, kişi sayısı ve örnek pasta seçilir, WhatsApp'tan sorulur. Fiyat hesaplanmaz (`occasions.json`) |
| `/hakkimizda` | Hikâyemiz | 1985, usta, "Bizde bir gün", "Dükkândan kareler" (`shots.json`) |
| `/iletisim` | İletişim & Konum | Harita, saat, telefon |
| `/siparis-bilgilendirme` | Sipariş koşulları | Teslim, iptal, alerjen, fiyat notu |
| `/gizlilik` | Gizlilik (KVKK) | Kısa, veri toplanmıyor beyanı |
| `*` | 404 | Gerçek 404 durum kodu |

Ürün detayı V1'de **modal**dır (ayrı URL yok). Ürün başına URL V2'ye bırakıldı.

## 4. Klasör yapısı

```
src/
  data/        business.json  products.json  reviews.json  faq.json
  lib/         pricing.ts  whatsapp.ts  schema.ts  open-status.ts
  components/  Header, Hero, CategoryCard, ProductCard, GramPicker,
               CartDrawer, ReviewMarquee, Gallery, MapFacade, Faq, Footer
  pages/       Home, Category, About, Contact, OrderInfo, Privacy, NotFound
  styles/      tokens.css
public/        images/ (v/: içerik özetli, bir yıl önbellek)  video/  fonts/  robots.txt
docs/          bu md dosyaları
```

## 5. Veri katmanı

### 5.1 `business.json` (PDF ile doğrulandı)

```json
{
  "name": "Çavuşoğulları Pastahanesi",
  "schemaType": "Bakery",
  "address": {
    "street": "Halkalı Merkez, 1. Karadut Sokağı No:14",
    "postalCode": "34303",
    "district": "Küçükçekmece",
    "city": "İstanbul",
    "country": "TR"
  },
  "phone": "+905423273427",
  "phoneDisplay": "0542 327 34 27",
  "whatsapp": "905423273427",
  "delivery": { "pickup": true, "courier": true },
  "hours": { "label": "Her gün", "opens": "09:00", "closes": "00:00" },
  "googleRating": { "value": 4.4, "asOf": "2026-12" },
  "maps": { "cid": "…", "placeId": "…", "lat": 41.0350638, "lng": 28.7968371 },
  "branches": [{ "id": "halkali-meydan", "name": "Halkalı Meydan", "…": "adres, saat, harita" }],
  "instagram": { "url": "…", "handle": "gazianteplicavusogullari", "followers": 29700, "asOf": "2026-12" },
  "legal": { "title": "TODO", "taxNo": "TODO", "mersis": "TODO" }
}
```

| Alan | Açıklama |
|---|---|
| `phone` | Uluslararası format, `tel:` bağlantısı ve schema.org için |
| `whatsapp` | `wa.me` için `+` ve boşluksuz numara. Şimdilik telefonla aynı numara. Numara henüz Business değil, **yayından önce WhatsApp Business'a geçilecek** |
| `delivery` | Gel-al ve paket servis. `courier: false` yapılınca sepetteki teslim seçimi kapanır. Bölge ve ücret WhatsApp'ta konuşulur |
| `googleRating.asOf` | Puan değiştiği için sitede "Aralık 2026 itibarıyla" ibaresiyle gösterilir |
| `legal` | Footer'da ticari unvan, vergi no, MERSİS için. İşletmeden alınacak |

### 5.2 Ürün modeli (`products.json`)

```ts
type Category = 'yas-pasta' | 'kuru-pasta' | 'sutlu-tatlilar' | 'tatlilar-ekler' | 'baklava';
type Allergen = 'sut' | 'gluten' | 'yumurta' | 'findik' | 'fistik' | 'susam';

type Pricing =
  | { type: 'gram'; refGrams: number; refPrice: number; grams: number[] }
  | { type: 'adet'; price: number }
  | { type: 'boy';  sizes: { label: string; serves: string; price: number }[] };

interface Product {
  id: string; slug: string; category: Category;
  name: string; short: string; description: string;
  image: { src: string; alt: string };
  featured?: boolean; available: boolean;
  allergens: Allergen[];
  allergensVerified: boolean;
  pricing: Pricing;
  leadTimeHours?: number;
}
```

| Parça | Açıklama |
|---|---|
| `Category` | Katalogdaki 5 kategorinin sabit listesi. Yazım hatasını derleme anında yakalar |
| `Allergen` | Alerjen etiketleri. Kartta ikon olarak gösterilir |
| `allergensVerified` | İşletme alerjen bilgisini onaylamadıysa `false`. Kartta ikon gösterilmez, yalnızca genel alerjen uyarısı çıkar. Tahminle alerjen yazılmaz |
| `Pricing` `gram` | Referans gramaj ve fiyatı (500 g = 750 ₺) + seçilebilir gramajlar (500 g, 1 kg). Diğer gramajlar buna orantılanır |
| `Pricing` `adet` | Tek fiyatlı ürün (örn. ekler) |
| `Pricing` `boy` | Yaş pasta gibi kişilik/boy seçilen ürünler |
| `leadTimeHours` | Ön sipariş süresi. Mesajda ve kartta gösterilir |

### 5.3 Fiyat kuralı (`lib/pricing.ts`)

```ts
export function priceFor(
  p: Pricing,
  sel: { grams?: number; size?: string; qty: number }
): number {
  switch (p.type) {
    case 'gram':
      return Math.round((p.refPrice * (sel.grams ?? p.refGrams)) / p.refGrams) * sel.qty;
    case 'adet':
      return p.price * sel.qty;
    case 'boy': {
      const s = p.sizes.find((x) => x.label === sel.size);
      if (!s) throw new Error('Geçersiz boy');
      return s.price * sel.qty;
    }
  }
}
```

| Satır | Ne yapar |
|---|---|
| `priceFor(p, sel)` | Ürünün fiyat modeli ve müşterinin seçimini alıp toplam tutarı verir |
| `case 'gram'` | Referans fiyatı (500 g için verilen fiyat) seçilen gramaja orantılar, **en yakın 1 ₺'ye yuvarlar**, adetle çarpar. Gramaj seçilmediyse referans gramajı kullanır |
| `case 'adet'` | Sabit fiyat × adet |
| `case 'boy'` | Seçilen boyu bulur, bulamazsa hata fırlatır (sessizce 0 ₺ üretmez) |

Fiyatlar **KDV dahil** gösterilir. Sepet toplamı "tahmini tutar"dır; nihai tutar WhatsApp'ta teyit edilir.

### 5.4 `reviews.json` (PDF'teki 6 yorum)

Kurallar: soyad kısaltılır, tarih yazılmaz (PDF'teki "bir ay önce" ifadeleri eskir), metin içinde değişiklik yapılmaz. Kısaltılan yerlerde `…` kullanılır. Yalnızca boşluk ve noktalama düzeltilmiştir. Kaynak olarak Google bağlantısı verilir.

```json
[
  { "id": "r1", "author": "Hüseyin Ş.", "rating": 5,
    "text": "Çok lezzetli ürünler, taze ve kaliteli hizmet. Güler yüzlü personeliyle kesinlikle tavsiye ederim. Herkese gönül rahatlığıyla öneriyorum!" },
  { "id": "r2", "author": "Mustafa B.", "rating": 5,
    "text": "…soğuk baklavası ve pastalarını deneyin." },
  { "id": "r3", "author": "Güler Ö.", "rating": 5, "badge": "Yerel Rehber",
    "text": "Eklerin müdavimi olduk o kadar lezzetli ki ben ekler yemem diyen misafir Ay ne güzelmiş diyerek afiyetle yedi…" },
  { "id": "r4", "author": "Efes D.", "rating": 5,
    "text": "İsrafil ustanın ikram olarak verdiği tatlı boğazımdan aktı gitti aşırı güzeldi. Lütfen bütün dünya bu lezzetin farkına acilen varsın." },
  { "id": "r5", "author": "Damla K.", "rating": 5,
    "text": "Ne zaman uğrasam her zaman ikramda bulunulan, ayak üstü uğrasam bile çay dahi unutmayan…" },
  { "id": "r6", "author": "Cihat K.", "rating": 5,
    "text": "Sürekli tatlıları burdan alıyorum, gerçekten çok güler yüzlü insanlar, karşılaması müşteriyle iletişimi gerçekten çok iyi, kesinlikle tavsiye ediyorum." }
]
```

Not: `r4` bir çalışanın adını içerir. Sitede yayımlamadan önce çalışanın onayı alınmalı, yoksa metin `…` ile kırpılır.

### 5.5 Başlangıç ürün verisi (işletmenin verdiği fiyatlar)

**28 çeşit** var (2026-12-20, işletmenin sipariş listesinden). Ad ve kısa tanımlar oradan alındı, fiyatlar aşağıdaki gruplarla aynı. Her ürünün `group` alanı bu tablodaki gruptur. Listedeki "Sepette …" indirimleri siteye alınmadı. Tam veri: `products.json`.

| Grup (kart) | Kategori | Fiyat tipi | Fiyatlar (KDV durumu teyit bekliyor) |
|---|---|---|---|
| Yaş Pasta | `yas-pasta` | `boy` | 4–6 kişilik 1.450 ₺ · 7–8 kişilik 1.800 ₺ · 10–12 kişilik 2.000 ₺ |
| Kuru Pasta | `kuru-pasta` | `gram` | 500 g 750 ₺ · 1 kg 1.500 ₺ |
| Sütlü Tatlılar | `sutlu-tatlilar` | `adet` | 1 adet 340 ₺ (2026-12-20: adetle satılır) |
| Soğuk Lezzetler (soğuk baklava dahil) | `tatlilar-ekler` | `gram` | 500 g 1.050 ₺ · 1 kg 2.100 ₺ |
| Ekler | `tatlilar-ekler` | `gram` | 500 g 800 ₺ · 1 kg 1.600 ₺ |
| İbiza Tatlı | `tatlilar-ekler` | `gram` | 500 g 900 ₺ · 1 kg 1.800 ₺ |

**Baklava** (tepsi baklavalar) beşinci kategori olarak eklendi (karar). Çeşit adları ve 500 g fiyatları gelince `products.json`'a girer. Fiyat olmadan kategori sayfası yayınlanmaz.

İşletme yalnızca **500 g** fiyatını verdi. 1 kg fiyatları bunun iki katı olarak hesaplandı. 1 kg için ayrı bir fiyat varsa `refPrice` yerine açık fiyat alanı eklenir.

## 6. WhatsApp sipariş

```ts
export const buildWaLink = (phone: string, text: string) =>
  `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
```

| Parça | Açıklama |
|---|---|
| `wa.me/{numara}` | WhatsApp'ın resmi kısa bağlantısı, telefonda uygulamayı, bilgisayarda WhatsApp Web'i açar |
| `?text=` | Mesaj kutusunu önceden doldurur, müşteri göndermeden önce düzenleyebilir |
| `encodeURIComponent` | Türkçe karakter, boşluk ve satır sonlarını URL için güvenli hale getirir |

**Mesaj şablonu:**

```
Merhaba Çavuşoğulları Pastahanesi, siteden sipariş vermek istiyorum.

Ürünler:
1) Soğuk Lezzetler (soğuk baklava), 500 g x 1, 1.050 ₺
2) Yaş Pasta, 7–8 kişilik x 1, 1.800 ₺

Tahmini toplam: 2.850 ₺ (KDV dahil)
Teslim şekli: Gel-al
Tarih / saat: 24.12.2026, 15:00
Ad soyad: …
Not: …
```

Kurallar: sepette en fazla 20 kalem, not alanı en fazla 200 karakter, yaş pastada "üzerine yazı" alanı en fazla 60 karakter. Her zaman **"Mesajı kopyala"** yedeği sunulur. Müşteri bilgileri sunucuya gönderilmez, yalnızca mesaj metnine girer. V1'de teslim şekli yalnızca **Gel-al**'dır (mesajda sabit satır). `delivery.courier` true olunca Gel-al/Adrese seçimi ve adres alanı eklenir.

## 7. Durum ve hidrasyon

- **Açık/Kapalı rozeti:** HTML'de nötr metin ("Her gün 09:00–00:00") basılır. Rozet tarayıcıda `Europe/Istanbul` saatine göre hesaplanır. Kapanış 00:00 olduğu için gün sonu 24:00 kabul edilir.
- **Sepet:** `localStorage` hidrasyondan sonra okunur, sunucu çıktısında sepet boş görünür.

## 8. Performans bütçesi (mobil, 4G)

| Metrik | Hedef |
|---|---|
| LCP | ≤ 2,5 sn |
| CLS | ≤ 0,1 |
| INP | ≤ 200 ms |
| İlk JS | ≈ 150 KB gzip altı |
| Hero görsel | ≤ 150 KB (AVIF/WebP) |
| Video | Poster + tembel yükleme, mobil sürüm ≤ 3 MB |

Bütçeyi aşan özellik (açılış animasyonu, 3D vb.) V1'e alınmaz.

## 9. Kararlar ve varsayımlar

| Durum | Madde |
|---|---|
| Karar (kullanıcı) | 4 ürün türü, gramaj bazlı fiyat, WhatsApp Business + hazır mesaj, otomatik kayan Google yorumları, görsel ve video kullanıcıdan gelecek |
| Varsayım | Çok sayfalı statik site |
| Varsayım | Seçilmiş yorumlar, kısaltılmış isimle, kaynak linkiyle |
| Varsayım | Sepet + hazır mesaj akışı |
| Karar (kullanıcı) | Resmî ad "Çavuşoğulları Pastahanesi". Yaş pasta boy/kişilik fiyatlı (`pricing.type: "boy"`). Sipariş şimdilik 0542 327 34 27'ye. Teslimat şimdilik yalnızca gel-al |
| Teyit gerekli | WhatsApp Business'a geçiş (yayından önce), ticari unvan, vergi no/MERSİS, yaş pasta boy listesi ve fiyatları |
