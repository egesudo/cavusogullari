# UI / UX: Çavuşoğulları Pastahanesi

**Sürüm:** taslak v1 · **Tarih:** 20 Aralık 2026
Görseller geldi. **Yaratıcı yön, güncel palet, hareket ve bölüm yerleşimi için `tasarim-yonu.md` esastır.** Çelişki olursa o dosya geçerlidir. Bu dosyadaki fonksiyonel UX kuralları (gramaj seçici, sepet, erişilebilirlik) geçerli kalır.

## 1. İlkeler

1. **Mobil önce.** Müşterilerin çoğu telefondan bakacak. Ana eylem (WhatsApp ile sipariş) her zaman bir dokunuş uzakta.
2. **Sıcak ve sade.** Pastane ruhu fotoğraf, renk ve kısa metinle gelir, süslü efektle değil.
3. **Güven.** Adres, saat, telefon, Google puanı ve gerçek yorumlar ilk ekranlarda.
4. **Hız.** Süsleme hız bütçesini (`mimari.md` §8) aşamaz.

## 2. Pastane ruhu (yorumlardan)

PDF'teki 6 yorumda öne çıkanlar, tasarımın ve metinlerin dayanağıdır:

| Değer | Yorumdaki karşılığı | Sitede nerede |
|---|---|---|
| **Güler yüz** | "güler yüzlü personel", "karşılaması" | Hero alt metni, Hakkımızda |
| **İkram / esnaf sıcaklığı** | çay ve tatlı ikramı, "eski esnaf" | "Pastane ruhu" bölümü |
| **Taze ve lezzetli** | "taze", "lezzetli" | Ürün kartları, hero |
| **Makul fiyat** | "fiyatlar makul" | Fiyatların açık gösterimi |
| **İmza ürünler** | soğuk baklava, pasta, ekler | Öne çıkanlar şeridi |

## 3. Renk tokenları

Güncel palet, gerekçesi ve kontrastlar: `tasarim-yonu.md` §4. Tek kaynak `src/styles/tokens.css`.

## 4. Tipografi

- **Başlık:** Fraunces, optik boy eksenli değişken dosya: tarayıcı büyük başlıkta ince-kalın kontrastı kendisi açar. Kalınlık 500 (`font-zarif`), büyük başlıkta harf aralığı -0,012em. **Gövde:** Instrument Sans (21 Aralık 2026'ya kadar Figtree).
- **Bölüm üst etiketi:** `ust-etiket` (küçük, büyük harf, 0,2em aralık, önünde altın çizgi). Açık zeminde `text-granit-700`, koyu zeminde `text-altin-300`. Altın açık zeminde küçük yazıda AA tutmaz, kırmızı yalnızca eylem içindir.
- Fiyat ve tablo rakamları eşit genişlikte (`tabular-nums`, `.font-serif` ve `table` için tabanda).
- İtalik dosyası yok: servis çalışanı `fonts/` altındaki her dosyayı herkese indirir (+86 KB). Krema yazıdaki eğiklik tarayıcınındır.
- Self-host, `font-display: swap`, yalnızca `latin` + `latin-ext` alt kümesi.
- **Türkçe testi (zorunlu):** `İĞÜŞÖÇ ığüşöç` cümlesi her ağırlıkta denenir. Özellikle büyük **İ** ve küçük **ı**.
- Ölçek: gövde 16–18 px, H1 `clamp(2.25rem, 6vw, 4rem)`, satır yüksekliği gövdede 1,6.

## 5. Ana sayfa bölüm sırası

1. **Üst şerit:** "Bugün açığız · 09:00–00:00" (tarayıcıda hesaplanır) + telefon
2. **Header (yapışkan):** logo · Lezzetlerimiz · Özel Gün · Hikâyemiz · İletişim · **[WhatsApp ile Sipariş]**
3. **Hero:** H1 + 1 cümle alt metin + 2 buton (Lezzetleri Keşfet / WhatsApp ile Sipariş) + fotoğraf. Altında güven şeridi: `4,4 ★ Google · Her gün 09:00–00:00 · Halkalı`
4. **Kategori kartları:** Yaş Pasta, Kuru Pasta, Sütlü Tatlılar, Tatlılar & Ekler, Baklava
5. **Öne çıkanlar:** soğuk baklava, ekler, pastalar
6. **Pastane ruhu:** iç mekân fotoğrafı + kısa video + 3 değer (Taze, Güler yüz, İkram)
7. **Yorumlar:** otomatik kayan şerit
8. **Nasıl sipariş verilir:** 3 adım (Seç → Sepete ekle → WhatsApp'ta onayla)
9. **Konum ve saatler:** harita kapağı, adres, telefon, yol tarifi
10. **SSS:** 6–8 kısa soru
11. **Footer:** WhatsApp düğmesi, iki adresin açık/kapalı durumu, adres, saat, yasal bağlantılar, ticari unvan/vergi no

### Hero başlık adayları (seçim bekliyor)

| # | Başlık | Gerekçe |
|---|---|---|
| A | **Çayımız demli, tatlımız taze.** | Yorumlardaki çay ikramı + tazelik |
| B | **Halkalı'nın tatlı durağı.** | Yerel, kısa, SEO dostu |
| C | **Gece yarısına kadar taze tatlılar, sıcak bir karşılama.** | Saat + güler yüz |

Alt metin önerisi: "Yaş pasta, ekler, soğuk baklava ve sütlü tatlılar. Halkalı Merkez'de her gün 09:00–00:00."

## 6. Yorum kaydırıcı

- **Yatay, yavaş, sonsuz kayan şerit.** Çapraz (eğimli) şerit, 6 yorumla kalabalık durur, görseller geldikten sonra karar verilir.
- **Duraklatma zorunlu:** fareyle üzerine gelince, odaklanınca, dokununca durur. Ayrıca görünür bir **Duraklat/Oynat** düğmesi (5 saniyeden uzun otomatik hareket kuralı).
- `prefers-reduced-motion` açıksa kayma kapanır, yatay kaydırılabilir kart dizisi gösterilir.
- Döngü için çoğaltılan kartlar `aria-hidden="true"` olur, ekran okuyucu her yorumu bir kez okur.
- Kart: 5 yıldız, kısaltılmış isim, metin. Altta "Google'da tüm yorumlar →" bağlantısı ve "Aralık 2026 itibarıyla 4,4 ★".

## 7. Katalog ve gramaj seçici

- Ürün kartı: fotoğraf, ad, tek satır tanım, alerjen ikonları, fiyat, **seçici**, "Sepete ekle".
- **Gramaj (kuru pasta, soğuk lezzetler, ekler, ibiza):** 500 g / 1 kg çip grubu. Seçince fiyat anında güncellenir. Varsayılan 500 g.
- **Boy (yaş pasta, yalnızca boy/kişilik fiyatı, kilo seçici yok):** kişilik çipleri (4–6, 7–8 ve 10–12 kişilik) + isteğe bağlı "üzerine yazı" (60 karakter).
- **Adet (sütlü tatlılar ve tüm ürünlerin miktarı):** − / + adımlayıcı.
- Fiyat altında küçük gri not: "KDV dahil".
- `leadTimeHours` varsa kartta: "Ön sipariş: en az 24 saat önce".
- Ürün tükendiyse buton "WhatsApp'tan sor" olur.
- Tüm dokunma hedefleri en az **44×44 px**.

## 8. Sepet ve WhatsApp akışı

- Sepet: mobilde alttan açılan panel, masaüstünde sağdan çekmece.
- İçerik: kalemler, **tahmini toplam**, teslim şekli (gel-al veya paket servis; adres siteye yazılmaz, WhatsApp'ta konuşulur), tarih-saat, ad soyad, not.
- Ana buton: **"WhatsApp'ta Siparişi Tamamla"** (`--wa-700`). İkincil: "Mesajı kopyala".
- Mobilde sayfa altında yapışkan çubuk: `Sepet (n) · Tutar · WhatsApp`.
- Metin dili: "Siparişiniz WhatsApp'ta netleşir. Nihai tutar ve hazırlık süresi orada teyit edilir."

## 9. İkon sistemi (SVG)

- Set: **Lucide** (`lucide-react`, ISC lisansı), `components/Icon.tsx` içinde Türkçe adlarla. 24 px grid, her boyda 1,75 px çizgi, yuvarlak uçlar, `currentColor`. Yalnızca kullanılan ikonlar siteye girer.
- Lucide'da olmayanlar aynı ızgarada elle çizildi: ekler, baklava, ince belli çay bardağı, Instagram.
- Alerjen ikonları kullanılmadığı için kaldırıldı. İşletme alerjenleri onaylarsa Lucide'dan (`Milk`, `Wheat`, `Egg`, `Nut`) alınır.
- Siteden çıkaran yazılı bağlantılarda `disari`, site içinde `sagOk`. Yol tarifi iki nokta arası rota simgesidir (kâğıt uçak "gönder" diye okunuyordu).
- WhatsApp ve Google logoları kendi marka kurallarına uygun, resmî biçimde kullanılır.

## 10. Hareket

- Süre 150–250 ms, yumuşak ease-out. Kaydırınca belirme hafif ve bir kez.
- Dekoratif ayraçlar ve geçişler (şerbet damlası, dilim açılışı vb.): `tasarim-yonu.md` §5.
- V1'de açılış (splash) animasyonu **yok**. İstenirse ilk ziyarette, ≤ 1,2 sn, atlanabilir olur.

## 11. Erişilebilirlik

- `<html lang="tr">`, tek H1, anlamlı başlık sırası.
- Her görselde Türkçe, açıklayıcı `alt`. Dekoratif olanlarda `alt=""`.
- Klavyeyle tüm akış kullanılabilir, belirgin odak halkası (2 px, `--karamel-500` + dış beyaz hat).
- Renk tek başına anlam taşımaz (alerjenlerde ikon + metin).
- Video: sessiz otomatik oynatma, altyazı gerekmeyen ambiyans videosu. Ses varsa kontrol düğmesi.

## 12. Görsel yönergesi (görseller gelince kesinleşir)

- Ürün fotoğrafları aynı oranda (4:5 veya 1:1), aynı ışık ve zeminde.
- Mekân fotoğrafları insan yüzünü belirgin göstermez ya da yazılı rıza ile kullanılır.
- Hero için dış cephe veya vitrin fotoğrafı; ikinci planda ürün makrosu.
