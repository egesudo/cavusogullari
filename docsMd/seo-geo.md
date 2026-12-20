# SEO ve GEO: Çavuşoğulları Pastahanesi

**Sürüm:** taslak v1 · **Tarih:** 20 Aralık 2026
**GEO** = yapay zekâ arama/sohbet araçlarının (ChatGPT, Gemini, Perplexity, Copilot vb.) siteyi doğru anlaması ve doğru alıntılaması.

## 1. Hedef aramalar (yerel odaklı)

| Öncelik | Arama niyeti | Sayfa |
|---|---|---|
| 1 | Halkalı pastane, Küçükçekmece pastane | Ana sayfa, İletişim |
| 1 | Halkalı yaş pasta | `/lezzetlerimiz/yas-pasta` |
| 1 | soğuk baklava Halkalı | `/lezzetlerimiz/tatlilar-ekler` |
| 1 | baklava Halkalı, Halkalı baklavacı | `/lezzetlerimiz/baklava` |
| 2 | Halkalı ekler, Halkalı kuru pasta, Halkalı sütlü tatlı | İlgili kategori |
| 2 | Küçükçekmece doğum günü pastası | Özel gün pastası (yapıldığı teyit edildi, 20 Aralık 2026) |
| 3 | Çavuşoğulları Pastahanesi (marka araması) | Ana sayfa |

Kelime doldurma yapılmaz. Her sayfa tek bir niyete cevap verir.

## 2. Sayfa bazlı etiketler

| Sayfa | Title (≤ 60 krk) | Meta description (≤ 155 krk) |
|---|---|---|
| Ana | Çavuşoğulları Pastahanesi, Halkalı Küçükçekmece Pastane | Halkalı Merkez'de yaş pasta, ekler, soğuk baklava ve sütlü tatlılar. Her gün 09:00–00:00 açığız. WhatsApp'tan kolayca sipariş verin. |
| Yaş Pasta | Halkalı Yaş Pasta Çeşitleri ve Fiyatları, Çavuşoğulları | Taze yaş pasta çeşitleri, boy ve kişilik fiyatlarıyla. Halkalı Merkez'de, WhatsApp'tan ön sipariş verebilirsiniz. |
| Kuru Pasta | Kuru Pasta Çeşitleri, Çavuşoğulları Pastahanesi Halkalı | Gramaj fiyatlarıyla taze kuru pastalar. Halkalı Merkez'den alın ya da WhatsApp'tan sipariş verin. |
| Sütlü Tatlılar | Sütlü Tatlılar ve Fiyatları, Çavuşoğulları Halkalı | Günlük hazırlanan sütlü tatlılar, gramaj ve porsiyon fiyatlarıyla. |
| Tatlılar & Ekler | Soğuk Baklava, Ekler ve Tatlılar, Çavuşoğulları | Soğuk baklava, ekler ve geleneksel tatlılar. Fiyatlar KDV dahil, WhatsApp'tan sipariş kolay. |
| Baklava | Halkalı Baklava Çeşitleri ve Fiyatları, Çavuşoğulları | Tepsi baklava çeşitleri 500 g fiyatlarıyla. Halkalı Merkez'den alın ya da WhatsApp'tan sipariş verin. |
| Özel gün pastası | Doğum Günü ve Özel Gün Pastası, Çavuşoğulları Halkalı | Halkalı'da doğum günü, nişan ve düğün pastası. Gününüzü, kişi sayısını ve yazıyı seçin, fiyatı WhatsApp'tan sorun. |
| Hikâyemiz | Hikâyemiz, Çavuşoğulları Pastahanesi | 1985 yılından bugüne Çavuşoğulları: Gaziantepli bir pastanenin hikâyesi, ustamız ve Halkalı'daki dükkânımızdan kareler. |
| İletişim | Adres, Telefon ve Saatler, Çavuşoğulları Pastahanesi | 1. Karadut Sokağı No:14, Halkalı Merkez, Küçükçekmece. Her gün 09:00–00:00. Tel: 0542 327 34 27. |

Her sayfada **tek H1**, benzersiz title/description, kendine işaret eden `canonical`.

## 3. Yapılandırılmış veri (JSON-LD)

Ana sayfada, `business.json`'dan **otomatik üretilir** (elle kopyalanmaz):

```json
{
  "@context": "https://schema.org",
  "@type": "Bakery",
  "@id": "https://ALANADI/#bakery",
  "name": "Çavuşoğulları Pastahanesi",
  "url": "https://ALANADI/",
  "telephone": "+905423273427",
  "image": ["https://ALANADI/images/dis-cephe.webp"],
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Halkalı Merkez, 1. Karadut Sokağı No:14",
    "postalCode": "34303",
    "addressLocality": "Küçükçekmece",
    "addressRegion": "İstanbul",
    "addressCountry": "TR"
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      "opens": "09:00",
      "closes": "00:00"
    }
  ],
  "hasMenu": "https://ALANADI/lezzetlerimiz",
  "sameAs": ["GOOGLE_MAPS_URL", "INSTAGRAM_URL"]
}
```

| Alan | Açıklama |
|---|---|
| `@type: Bakery` | schema.org'daki pastane/fırın türü, arama motoruna işletme türünü söyler |
| `@id` | İşletmenin sabit kimliği. Diğer şemalar buna referans verir |
| `telephone`, `address` | Google İşletme Profili ile **birebir aynı** olmalı |
| `openingHoursSpecification` | Her gün 09:00–00:00. GBP'deki saatle aynı tutulur, yayından önce Rich Results Test ile denenir |
| `hasMenu` | Katalog sayfasına işaret eder |
| `sameAs` | Aynı işletmenin diğer resmî profilleri. Entity eşleştirmesi için |

Ek şemalar: kategori sayfalarında `BreadcrumbList`, SSS'te `FAQPage` (zengin sonuç garantisi yok, GEO için içerik değeri var). Menü ve kategori sayfalarında `Menu` → `MenuItem` → `Offer` vardır, fiyatlar `products.json`'dan otomatik basılır (`src/lib/schema.ts`).

**Eklenmeyecek:** `AggregateRating` / `Review`. İşletmenin kendi sitesindeki puan işaretlemesi faydalı sonuç vermez ve yönerge riski taşır. Puan sayfada görsel olarak, Google bağlantısıyla gösterilir.

## 4. Teknik SEO kontrol listesi

- [x] Statik prerender: sayfa kaynağında (View Source) ürün adları, fiyatlar, adres görünüyor
- [x] `sitemap.xml` build'de otomatik (alan adı girilince üretilir), `lastmod` dolu. `robots.txt` sitemap'i gösteriyor
- [ ] Tek alan adı biçimi (www veya çıplak), diğeri 301 ile yönlenir. HTTPS zorunlu
- [x] Gerçek 404 durum kodu, kırık iç bağlantı yok
- [x] `<html lang="tr">`. TR dışı dil yok, `hreflang` gerekmez
- [x] Open Graph + Twitter kartı (1200×630), favicon seti (`npm run share`)
- [x] Görseller: AVIF/WebP, `width`/`height` yazılı, hero `fetchpriority="high"`, alttakiler `loading="lazy"`
- [x] Dosya adı anlamlı: `urun-soguk-baklava-….webp`. `alt` Türkçe ve açıklayıcı
- [x] İç bağlantı: kategori ↔ ürünler ↔ sipariş bilgilendirme ↔ iletişim
- [ ] Core Web Vitals bütçesi (`mimari.md` §8) mobilde sağlanıyor

## 5. Yerel SEO

1. **NAP tutarlılığı** (Ad, Adres, Telefon): site, Google İşletme Profili, Yandex Haritalar, Apple Maps, Bing Places aynı yazım ve formatta.
2. **Google İşletme Profili:** kategori "Pastane", site adresi, güncel saatler, gerçek fotoğraflar, ürün/menü alanı, yorumlara cevap.
3. GBP'deki site bağlantısına izleme etiketi: `?utm_source=google&utm_medium=gbp`.
4. Search Console + Bing Webmaster Tools doğrulaması, site haritası gönderimi.
5. **Halkalı Meydan şubesi** (1. İkitelli Caddesi No:17/C, her gün 06:00–23:00) ayrı `Bakery` kaydıdır, `parentOrganization` ile ana işletmeye bağlıdır. Google'da aynı adrese ait ikinci kayıt ("Gaziantepli Çavuşoğullari", 1 yorum) sahibi tarafından birleştirilmeli.
6. Resmî ad **Çavuşoğulları Pastahanesi** (karar verildi). Site, şema, GBP, Yandex/Apple/Bing profillerinde aynı yazım kullanılır. Tabela ve vergi levhasındaki yazımın da aynı olduğu yayından önce kontrol edilir.

## 6. GEO

- **Cevap önce:** her sayfanın ilk 1–2 cümlesi olgusal ve alıntılanabilir olur. Örnek: *"Çavuşoğulları Pastahanesi, İstanbul Küçükçekmece Halkalı Merkez, 1. Karadut Sokağı No:14'te hizmet veren bir pastanedir. Her gün 09:00–00:00 arası açıktır."*
- **SSS bölümü (9 soru):** Nerede? Saatler? Nasıl sipariş verilir? Yaş pasta için ne kadar önce sipariş gerekir? Teslimat var mı? (cevap: paket servis var, bölge ve ücret WhatsApp'tan sorulur) Alerjen bilgisi? Soğuk baklava var mı? Fiyatlar KDV dahil mi? (Cevaplar işletmeden teyit edilir, tahminle yazılmaz.)
- **Yapılandırılmış sunum:** fiyatlar gerçek HTML `<table>` ile, madde işaretli listelerle. Yapay zekâ araçları düz, taranabilir metni daha doğru alıntılar.
- **Güncellik:** fiyat sayfalarında "Son güncelleme: Aralık 2026" ve `dateModified`.
- **Tutarlı varlık adı:** sitede, şemada, GBP'de aynı yazım.
- **Bot erişimi (`robots.txt`):** arama botları (Googlebot, Bingbot, OAI-SearchBot, PerplexityBot) izinli. Eğitim amaçlı botlar (GPTBot, CCBot, Google-Extended) için karar işletmeye aittir, varsayılan: izinli.
- **Üçüncü taraf kanıt:** Google yorumları, Yandex/Apple profilleri. Yapay zekâ cevapları bunları da okur.
- `llms.txt`: isteğe bağlı, kanıtlanmış etkisi zayıf, düşük öncelik.

## 7. Ölçüm

| Araç | Ne için |
|---|---|
| Google Search Console | Sorgu, tıklama, indeks durumu |
| Bing Webmaster Tools | Bing/Copilot ve bazı yapay zekâ aramalarının dayandığı indeks |
| GBP İstatistikleri | Arama, yol tarifi, arama (telefon) |
| Çerezsiz analitik (Cloudflare Web Analytics gibi) | Sayfa görüntüleme ve **WhatsApp'a tıklama** olayı. Çerez yoksa onay banner'ı gerekmez |

Aylık kontrol: ilk 5 hedef sorguda sıralama, GBP'den gelen yol tarifi sayısı, WhatsApp tıklaması.

## 8. Yapılmayacaklar

Gizli metin, anahtar kelime doldurma, sahte ya da satın alınmış yorum, rakip adıyla karşılaştırma, başka bir sitenin görsel/metnini kopyalama, otomatik üretilmiş yüzlerce zayıf sayfa.
