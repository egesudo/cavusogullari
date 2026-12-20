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

## 3. Renk tokenları (kontrastlar hesaplandı)

```css
:root {
  --kakao-900: #2E1A0E;   /* metin, footer */
  --kakao-700: #6B3410;   /* birincil marka rengi */
  --karamel-500: #B8661E; /* vurgu */
  --krema-100: #F5E6CC;   /* kart yüzeyi */
  --vanilya-50: #FFF8EC;  /* sayfa zemini */
  --wa-700: #0B6B3A;      /* WhatsApp butonu */
}
```

| Token | Açıklama |
|---|---|
| `--kakao-900` | En koyu ton, gövde metni ve footer zemini |
| `--kakao-700` | Başlıklar, birincil buton, bağlantılar |
| `--karamel-500` | Yalnızca büyük metin, ikon ve süs öğeleri için |
| `--krema-100` / `--vanilya-50` | Yüzey ve zemin, sıcak "krema" hissi |
| `--wa-700` | WhatsApp'ın parlak yeşili beyaz yazıyla okunmadığı için koyu yeşil kullanılır |

| Çift | Oran | Sonuç (AA: 4,5 metin, 3 büyük metin/UI) |
|---|---|---|
| kakao-900 / vanilya-50 | 15,66 | Geçer |
| kakao-700 / vanilya-50 | 9,37 | Geçer |
| beyaz / kakao-700 (buton) | 9,89 | Geçer |
| kakao-700 / krema-100 | 8,04 | Geçer |
| beyaz / wa-700 | 6,61 | Geçer |
| krema-100 / kakao-900 (footer) | 13,44 | Geçer |
| karamel-500 / vanilya-50 | 4,01 | **Yalnızca büyük metin/ikon** |
| beyaz / #25D366 (parlak WhatsApp yeşili) | 1,98 | **Kullanılmaz** |

## 4. Tipografi

- **Başlık:** Fraunces (sıcak, yumuşak serif). **Gövde:** Figtree. Alternatif başlık: Playfair Display.
- Self-host, `font-display: swap`, yalnızca `latin` + `latin-ext` alt kümesi.
- **Türkçe testi (zorunlu):** `İĞÜŞÖÇ ığüşöç` cümlesi her ağırlıkta denenir. Özellikle büyük **İ** ve küçük **ı**.
- Ölçek: gövde 16–18 px, H1 `clamp(2.25rem, 6vw, 4rem)`, satır yüksekliği gövdede 1,6.

## 5. Ana sayfa bölüm sırası

1. **Üst şerit:** "Bugün açığız · 09:00–00:00" (tarayıcıda hesaplanır) + telefon
2. **Header (yapışkan):** logo · Lezzetlerimiz · Hakkımızda · İletişim · **[WhatsApp ile Sipariş]**
3. **Hero:** H1 + 1 cümle alt metin + 2 buton (Lezzetleri Keşfet / WhatsApp ile Sipariş) + fotoğraf. Altında güven şeridi: `4,4 ★ Google · Her gün 09:00–00:00 · Halkalı`
4. **Kategori kartları:** Yaş Pasta, Kuru Pasta, Sütlü Tatlılar, Tatlılar & Ekler, Baklava
5. **Öne çıkanlar:** soğuk baklava, ekler, pastalar
6. **Pastane ruhu:** iç mekân fotoğrafı + kısa video + 3 değer (Taze, Güler yüz, İkram)
7. **Yorumlar:** otomatik kayan şerit
8. **Nasıl sipariş verilir:** 3 adım (Seç → Sepete ekle → WhatsApp'ta onayla)
9. **Konum ve saatler:** harita kapağı, adres, telefon, yol tarifi
10. **SSS:** 6–8 kısa soru
11. **Footer:** adres, saat, yasal bağlantılar, ticari unvan/vergi no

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
- İçerik: kalemler, **tahmini toplam**, teslim şekli (V1: sabit "Pastaneden gel-al" bilgisi, kurye açılınca seçim ve adres alanı gelir), tarih-saat, ad soyad, not.
- Ana buton: **"WhatsApp'ta Siparişi Tamamla"** (`--wa-700`). İkincil: "Mesajı kopyala".
- Mobilde sayfa altında yapışkan çubuk: `Sepet (n) · Tutar · WhatsApp`.
- Metin dili: "Siparişiniz WhatsApp'ta netleşir. Nihai tutar ve hazırlık süresi orada teyit edilir."

## 9. İkon sistemi (SVG)

- Tek stil: 24 px grid, 1,75 px çizgi, yuvarlak uçlar, `currentColor`. React bileşeni olarak, ikon fontu yok.
- Liste: pasta dilimi, ekler, baklava, sütlü tatlı kasesi, kurabiye, çay bardağı, saat, konum, telefon, sepet, yıldız, kopyala, yol tarifi, alerjenler (süt, gluten, yumurta, fındık, fıstık, susam).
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
