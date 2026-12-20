# Tasarım Yönü, Hareket ve Konumlandırma

**Sürüm:** taslak v1 · **Tarih:** 20 Aralık 2026
**Kapsam:** Gelen görsel/videolara göre yaratıcı yön, palet, animasyon ve geçişler, bölüm yerleşimi, medya işleme. Çelişki olursa bu dosya `ui-ux.md`'nin ilgili bölümlerini geçersiz kılar.

## 1. Verilen kararlar

| # | Karar | Sonuç |
|---|---|---|
| 1 | Ana yön | **Tepsi ve baklava dilimi** (iskelet). Yorum bölümünde ikram/çay dokunuşu |
| 2 | Hero | Cephe fotoğrafı + hafif hareket (video veya kare dizisi yok) |
| 3 | Yapay zekâ ile üretilen görseller | **Geçici yer tutucu.** Yayından önce gerçek fotoğraf/videoyla değişir |
| 4 | Baklava | Beşinci kategori olarak eklenir. Çeşit ve 500 g fiyatları sonra gelecek |

## 2. Varlık envanteri ve kullanım planı

| Varlık | Kaynak | Ölçü | Nerede kullanılır | Durum |
|---|---|---|---|---|
| **D2** Köşe cephe, gün batımı (webp) | Gerçek fotoğraf gibi görünüyor | Dikey. Orijinal çözünürlük bilinmiyor, gönderimde küçülmüş olabilir | **Hero** (kemer çerçeve), konum bölümü, OG görseli | Kalıcı aday. **Orijinalini iste** |
| **D1** Geniş cephe | Yapay zekâ üretimi | 2752×1536 | Yalnızca tasarım denemesi | Geçici. Vitrin afişlerindeki yazılar bozuk, yayınlanmaz |
| **P1** Ürün panosu (26 ürün) | Yapay zekâ üretimi | 3278×1280 | Kart yer tutucuları | Geçici. 26 kareye kesilir (§8) |
| **V1** Baklava tepsileri | Gerçek | ~576×1024 dikey, 7,9 sn | "Tepsiden tezgâha" bandı, Baklava kategorisi başlığı | Kalıcı, ama yeniden çekilirse daha iyi |
| **V2** Kapıdan giriş ve vitrin | Gerçek | ~576×1024 dikey, 9,7 sn | "Pastane ruhu" dikey video kartı | Kalıcı, aynı not |
| **V3** Vitrin | Yapay zekâ üretimi | 1280×720 yatay, 10 sn | Yalnızca tasarım denemesi | Geçici |

Notlar:
- İki gerçek video düşük çözünürlüklü. Küçük çerçevede veya koyu kaplama altında arka plan olarak kullanılır. **Tam ekran hero yapılmaz.**
- D2 dikey olduğu için masaüstünde hero'nun sağ yarısında kemer çerçeveyle, mobilde tam genişlik kullanılır. Yatay bir cephe fotoğrafı da çekilirse OG ve konum bölümünde işe yarar.
- Videoların ses kanalı silinir (§8).

## 3. Yaratıcı konsept: "Tepsi ve Dilim"

Gaziantepli bir baklava ve pasta ustasının dükkânında vitrin, tepsi ve dilimle konuşulur. Site de öyle kurulur.

| Motif | Kaynağı | Kullanım |
|---|---|---|
| **Baklava dilimi** (elmas/eşkenar dörtgen) | Tepsilerdeki kesim, tavandaki kahve-krem karo | Arka plan deseni, ayraç, kart açılışı, ikon çerçevesi |
| **Dönen yuvarlak baklava tabelası** | Cephedeki asılı tabela | Hero rozeti, yükleme göstergesi, kaydırma halkası |
| **"pasta… baklava… fırın…"** | İç mekândaki altın harfli şerit | Hero'da hareketli üçlü, footer üstünde şerit |
| **Kemer (arch) çerçeve** | Vitrin yanlarındaki kemerli logo panelleri | Fotoğraf ve video çerçevesi |
| **Şerbet** | Baklavanın kendisi | Bölümler arası damla geçişi |
| **Çay bardağı buharı** | Yorumlardaki ikram teması | Yorum bölümü başlığı (yalnızca orada) |

Ton: sıcak, bol, esnaf cömertliği. Karanlık lüks veya soğuk minimalizm değil.

## 4. Palet (logo, tabela ve Instagram)

Aralık 2026'da işletmenin Instagram hesabı (@gazianteplicavusogullari), logosu ve dükkân cephesi incelenerek yenilendi. Önceki kakao ve krema paleti bırakıldı. 20 Aralık 2026'da zemin beyazdan yumuşak kreme alındı (`denetim.md`): beyaz kart beyaz zeminde kayboluyordu. Krem yalnızca zemindedir, marka renkleri ve beyaz kartlar değişmedi. Kartlar ince kenar ve sıcak gölgeyle (`--golge-kart`) ayrılır.

| Nereden | Ne görünüyor | Sitede |
|---|---|---|
| Logo, hikâye kapakları | Beyaz zemin, kırmızı yazı, yeşil defne, kırmızı-yeşil çift halka | Logo rozeti, `.bant` çizgisi, birincil buton, fiyat |
| Işıklı tabela | Siyah üstünde yeşil ve kırmızı, altın harfler | Koyu bölümler, altın başlıklar |
| Gönderiler | Siyah granit tezgâh, beyaz kutu, fıstık yeşili, altın mozaik | Zemin, kartlar, dilim deseni |

```css
  /* Marka: logo, ışıklı tabela ve tezgâhtan alındı (tasarim-yonu.md §4) */
  --granit-900: #1B1A19;  /* siyah granit tezgâh ve tabela: metin, koyu bölüm, footer */
  --granit-700: #45403B;  /* alan ve seçenek kenarlığı, koyu zeminde ince çizgi */
  --kirmizi-600: #CB1F29; /* logo kırmızısı: birincil buton, fiyat, bağlantı, hata */
  --kirmizi-900: #7A0F1A; /* kırmızı butonun üzerine gelince */
  --yesil-700: #17633A;   /* logodaki defne: halka, "Gaziantepli", süs ikonu */
  --yesil-500: #009A4B;   /* logonun canlı yeşili: yalnızca çizgi ve halka */
  --kutu-50: #FBF6EC;     /* krem: sayfa zemini */
  --mermer-100: #F3EADA;  /* koyu krem: bölüm zemini, koyu zeminde metin */
  --mermer-300: #DFD1B9;  /* kart kenarı ve ayraç */
  --wa-700: #0B6B3A;      /* yalnızca WhatsApp butonu */

  /* Vurgu */
  --fistik-700: #4F6B1C;  /* tabeladaki fıstık */
  --fistik-500: #8DB32A;  /* fıstık tozu: yalnızca süs */
  --karamel-500: #BF6210; /* kızarmış baklava: yıldız, ikon, odak halkası; metinde kullanılmaz */
  --altin-500: #C9A24A;   /* altın mozaik; açık zeminde yalnızca süs */
  --altin-300: #E6C97A;   /* koyu zeminde başlık */
```

Logo (`scripts/media.mjs` hazırlar) saydam zeminlidir, koyu zeminde beyaz etiket üzerine konur. Üzerindeki "Pasta - Baklava - Börek" satırı küçük boyda okunmadığı için alınmaz. Sekme simgesi logodaki Ç harfidir.

Denge kuralı: kırmızı yalnızca eylem, fiyat ve bağlantıda. Seçili seçenek granit siyahı. Yeşil buton yalnızca WhatsApp'ındır.

| Metin / zemin | Oran |
|---|---|
| granit-900 / kutu-50 | 16,13 |
| granit-900 / mermer-100 | 14,56 |
| kirmizi-600 / kutu-50 | 5,17 |
| kirmizi-600 / mermer-100 | 4,67 |
| beyaz / kirmizi-600 | 6,15 |
| beyaz / wa-700 | 6,61 |
| yesil-700 / kutu-50 | 6,76 |
| altin-300 / granit-900 | 10,76 |
| mermer-100 / granit-900 | 14,56 |
| karamel-500 / kutu-50 | 3,92 (yalnızca ikon) |

## 5. Hareket sistemi

### 5.1 Tokenlar ve kurallar

```css
:root {
  --dur-fast: 150ms;
  --dur-base: 250ms;
  --dur-slow: 600ms;
  --ease-out: cubic-bezier(0.2, 0.7, 0.2, 1);
}
```

| Token | Açıklama |
|---|---|
| `--dur-fast` | Buton basma, çip seçimi |
| `--dur-base` | Kart hover, menü |
| `--dur-slow` | Bölüm girişi, dilim açılışı |
| `--dur-exit` (180ms) | Pencere ve sepet kapanışı, açılıştan kısa |
| `--ease-out` | Hızlı başlayıp yumuşak biten eğri, "yerine oturma" hissi |

- Yalnızca `transform`, `opacity` ve `clip-path` canlandırılır. Boyut/konum (`width`, `top`) canlandırılmaz. Tek istisna sık sorulanların açılışı (`height`): küçük bir alan, seyrek kullanılır.
- Basit durum geçişi CSS ile, yaylı ve sıralı hareket **Motion** çekirdeğiyle (`motion/mini`, `src/lib/effects.ts`). React paketi (`motion/react`) eklenmez. Ek JS bütçesi **≤ 20 KB gzip**, kullanılan ~12 KB (ikonlar dahil).
- Hareketin karakteri hamur gibi: hafif esner, çabuk oturur (`soft()`: 0,4–0,8 sn, düşük yaylanma).
- CSS scroll-driven animation kullanılacaksa `@supports` içinde, desteklemeyen tarayıcıda içerik hareketsiz ama tam görünür.
- LCP öğesi (hero fotoğrafı) hiçbir animasyonu beklemez, ilk karede görünür.
- `prefers-reduced-motion: reduce` ve `Save-Data` açıksa bütün süslü hareketler kapanır (§5.4).

### 5.2 Animasyon kataloğu

| ID | Ad | Nerede | Teknik | Maliyet |
|---|---|---|---|---|
| A1 | **Şerbet damlası geçişi** | Hero→kategoriler, bölüm sınırları | Satır içi SVG, damlayan altın-amber yol. `translateY` + `scaleY` ile 1 kez akar | Düşük |
| A2 | **Dilim açılışı** | Kategori kartları, galeri kareleri | `clip-path` elmastan kareye (§5.3) | Düşük |
| A3 | **Altın üçlü** | Hero ve footer | "pasta… baklava… fırın…" kelimeleri sırayla altın parıltısı (gradient kaydırma) | Düşük |
| A4 | **Dönen tabela rozeti** | Hero köşesi, yükleme, kaydırma halkası | SVG dilimli daire, 40 sn yavaş dönüş. Halka: `stroke-dashoffset` ile sayfa ilerlemesi | Düşük |
| A5 | **Hero yavaş yakınlaşma** | Hero fotoğrafı | `transform: scale(1 → 1.06)` 14 sn, bir kez. Tabela LED'inde yumuşak parıltı (`opacity`) | Düşük |
| A6 | **Kart tepkisi** | Kategori kartı, ürün görseli | Üzerine gelince kart 4 px yükselir ve gölgesi artar, görsel hafif büyür, ok kayar. Planlanan 3° eğim yapılmadı: alışverişte işlevi yok | Düşük |
| A7 | **Fiyat sayacı** | Gramaj/boy çipi | Seçim değişince yeni fiyat, artarsa alttan, azalırsa üstten gelir (`Price`). Seçili boyun koyu zemini yeni seçeneğe kayar. İlk açılışta hareket yok | Düşük |
| A8 | **Dilim sepete uçar** | "Sepete ekle" | Baklava dilimi düğmeden yay çizerek sepete gider, sepet zıplar | Orta |
| A9 | **Çay buharı** | Yorum başlığı | 3 sn döngülü SVG buhar çizgileri | Düşük |
| A10 | **Yorum şeridi** | Yorumlar | `translateX` sonsuz kayma (`ui-ux.md` §6 kuralları) | Düşük |
| A11 | **Video kartı** | V1/V2 | Yarısı ekrana gelince kendiliğinden bir kez oynar, son karede durur; bölüme dönülünce yeniden oynar. Sessiz, döngüsüz, **düğmesiz** (karar: 2026-12-20). Klipler 5 sn'den kısa | Orta |
| A12 | **Asılı AÇIĞIZ/KAPALI tabelası** | Konum bölümü | Ekrana girince çiviye yeni asılmış gibi bir kez sallanır, hover'da hafif sallanır | Düşük |
| A13 | **Sayfa geçişi** | Site içi bütün bağlantılar | `document.startViewTransition` (`lib/page-transition.ts`), üst çubuk yerinde kalır. Destek yoksa olağan geçiş | Düşük |
| A14 | **Nasıl sipariş verilir** | 3 adım | Adımlar kaydırınca sırayla belirir (A15 ile aynı) | Düşük |
| A15 | **Bölüm girişi** | Bölüm başlıkları, adımlar, "İçeri buyurun" maddeleri | `.belir`: ekrana girince yaylı yükseliş, yan yana olanlar sırayla. Dilim rakamı kabarır, ikonlar çizgi çizgi belirir. Ürünlerde ve ilk ekranda kullanılmaz | Düşük |
| A17 | **Açılış ekranı** | Ana sayfa, ziyaret başına bir kez | Siyah granit, ortada logo, çevresinde 8 altın çizgi çizim. 2 sn sonunda baklava dilimi gibi açılır (`clip-path`). Kararı `public/acilis.js` ilk kareden önce verir, hareket yalnızca CSS'tedir. Dokununca geçilir | Düşük |
| A18 | **Gökyüzü** | Hikâyemiz, "Bizde bir gün" | Sabah kreminden gece granitine geçen şerit, 4 çizim. Güneş yay boyunca ilerleyip hilale döner (4,5 sn, bir kez). Telefonda ve tablette şerit dikeydir, güneş hareket etmez. O anki adım "Şu an" ile işaretlenir | Düşük |
| A19 | **Saçılmış baskılar** | Hikâyemiz, "Dükkândan kareler" | Siyah tezgâhta eğik duran, kenarından çikolata ve krema akan 5 baskı. Tek tek bırakılır, üzerine gelinen doğrulur. Yazı gösterilmez | Düşük |
| A20 | **Dönen vitrin** | Lezzetlerimiz sayfasının başı | Logo kırmızısı zeminde, standda yaş pasta; 8 çeşit çevresinde 40 saniyede bir tur döner. Yalnızca CSS (`index.css` "Dönen vitrin"), sıra `translateZ` ile. Üzerine gelince, klavyeyle gezerken ve pencere açıkken bekler, hareket kapalıyken ürünler halkada durur. "Vitrinde şimdi" öne gelen ürünün adını ve fiyatını yazar | Orta |
| A16 | **Pencere, sepet, menü, sorular** | Ürün penceresi, sepet, mobil menü, SSS | `@starting-style` ile açılış, `afterExit` ile kapanış | Düşük |

### 5.3 Örnek: dilim açılışı (A2)

```css
.dilim {
  clip-path: polygon(50% 0, 100% 50%, 50% 100%, 0 50%);
  transition: clip-path var(--dur-slow) var(--ease-out);
}
.dilim.is-visible {
  clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);
}
@media (prefers-reduced-motion: reduce) {
  .dilim { clip-path: none; transition: none; }
}
```

| Satır | Ne yapar |
|---|---|
| İlk `polygon(...)` | Elementi 4 köşeli **elmas** olarak kırpar (üst, sağ, alt, sol orta noktalar) |
| `transition: clip-path ...` | Kırpma şekli değişirken yumuşak geçiş uygular |
| `.is-visible` + ikinci `polygon` | Ekrana girince (JS bu sınıfı ekler) elmas, tam kareye genişler. İki polygon da 4 noktalı olduğu için tarayıcı aradaki şekli hesaplayabilir |
| `@media (prefers-reduced-motion)` | Hareket azaltma açıksa kırpmayı ve geçişi kaldırır, kart doğrudan görünür |

### 5.4 Hareket azaltma ve erişilebilirlik

| Durum | Davranış |
|---|---|
| `prefers-reduced-motion: reduce` | A1, A2, A3, A5, A6, A7, A8, A9, A13, A15, A16 kapalı. Yorum şeridi yatay kaydırılabilir diziye döner, videolar poster karede durur |
| `Save-Data` açık veya yavaş bağlantı | Videolar yüklenmez, poster gösterilir |
| 5 sn'den uzun otomatik hareket (A4, A10, A20) | Görünür **Duraklat** düğmesi veya hareketi duraklatan ortak "Animasyonları durdur" anahtarı (footer'da) |
| Odak | Animasyon odak halkasını gizlemez. Tüm etkileşimler klavyeyle de çalışır |

### 5.5 Sonraya bırakılan fikirler (V2)

- **Kendi kutunu doldur:** Ekler kutusu görselindeki 12 gözlü kutu. Müşteri çeşitleri seçer, WhatsApp mesajına satır olarak girer. Adet ve gramaj ilişkisi bilinmeden yapılamaz.
- **Pasta üstü yazı önizleme:** Müşteri yazıyı yazar, SVG ile pasta üstünde görür (yalnızca tarayıcıda).
- **Scroll ile içeri giriş:** V2'den kare dizisiyle (≈1 MB). Yüksek çözünürlüklü yeni çekimle düşünülür.
- **Bugünün vitrini:** İşletme günlük çeşitleri bir JSON'a yazar. Bu, bakım yükü getirir, ancak taze imajını güçlendirir.
- 3D tabela ve 3D pasta: performans bütçesini zorladığı için bu aşamada yok.

## 6. Bölüm bazlı yerleşim

| # | Bölüm | Masaüstü | Mobil | Varlık | Hareket |
|---|---|---|---|---|---|
| 1 | **Hero** | 12 kolon: sol 6 metin (H1, altın üçlü, 2 buton), sağ 6 kemer çerçeveli dikey cephe fotoğrafı, köşede dönen rozet | Tam genişlik dikey fotoğraf, alta koyu gradyan, metin üstte | D2 | A5, A3, A4 |
| 2 | Güven şeridi | `4,4 ★ Google · 09:00–00:00 · Halkalı`, elmas ayraçlarla | Kaydırılabilir tek satır | metin | yok |
| 3 | **Tepsi şeridi** (5 kategori) | Bento: 3 + 2 tepsi kart. Kart = krema zemin, altın ince kenar, ürün görseli, ad | Yatay `scroll-snap` | P1 kareleri (geçici) | A2, A6 |
| 4 | Şerbet damlası | Hero ile Tepsi şeridi arası | aynı | SVG | A1 |
| 5 | Öne çıkanlar | 3 kart: Soğuk Lezzetler, Ekler, Yaş Pasta. Gramaj/boy çipi kartın üstünde | Tek sütun | P1 | A7, A8 |
| 6 | **Tepsiden tezgâha** | Tam genişlik koyu bant, V1 yavaş döngü arka planda (bulanık, kakao kaplama), önünde metin | Dikey video tam sığar | V1 | A11 |
| 7 | **Pastane ruhu** | V2 kemer çerçeveli dikey kart (tıklayınca büyür), yanında iç/dış fotoğraf bento, 3 değer: Taze, Güler yüz, İkram | Video üstte, değerler altta | V2, D2 | A11, A2 |
| 8 | **Yorumlar** | Tam genişlik kayan şerit | Aynı | reviews.json | A10, A9 |
| 9 | Nasıl sipariş verilir | 3 adım yatay | Dikey | ikonlar | A14 |
| 10 | **Konum ve saat** | Sol kart (adres, tel, yol tarifi), sağda harita kapağı üzerinde D2'den kırpılmış cephe, asılı AÇIĞIZ/KAPALI | Dikey akış | D2 | A12 |
| 11 | SSS | Akordeon | Aynı | metin | yok |
| 12 | Footer | Altın "pasta ◆ baklava ◆ fırın", çevresinde renkli çay, baklava, pasta dilimi ve kurabiye (`Treats.tsx`); zeminde silik baklava dilimleri, altta tepsi desenli büyük "Çavuşoğulları" | Çizimler tek sıra ve bölüm yanlarında | `baklava-desen.svg`, `baklava-tepsi.svg` | A3, A9 |

Kategori sayfalarında başlık bandı: kategori adı + dilim deseni; Baklava sayfasında V1'den kırpılmış bant.

## 7. Performans ve ödünleşimler

| Konu | Karar |
|---|---|
| Animasyon bütçesi | Ek JS ≤ 20 KB gzip, ana iş parçacığında uzun görev yok, 60 fps hedefi |
| Videolar | Toplam ≤ 3 MB (ölçülen: V1 + V2 ≈ 1,15 MB). `preload="none"`, görününce yükle |
| Hero | AVIF/WebP, `fetchpriority="high"`, animasyon LCP'yi geciktirmez |
| Dekoratif SVG | Satır içi, her biri ≤ 4 KB |
| Ağır efekt | Bütçeyi aşarsa kalkar. Öncelik sırası: A1, A2, A3 korunur, A8, A13 ilk gidenler |

## 8. Medya işleme hattı

### 8.1 Video (ses kanalı silinir, boyut düşürülür)

```bash
ffmpeg -i baklava-tepsileri.mp4 -an -vf "scale=480:-2,fps=24" -c:v libx264 -crf 32 -preset slow -movflags +faststart baklava-tepsileri-480.mp4
ffmpeg -i baklava-tepsileri.mp4 -ss 1 -frames:v 1 -vf "scale=480:-2" baklava-tepsileri-poster.webp
```

| Parça | Ne yapar |
|---|---|
| `-an` | Ses kanalını siler. İç mekân kayıtlarında müşteri konuşması olabilir, sessiz video zaten otomatik oynar |
| `scale=480:-2` | Genişliği 480 px yapar, yüksekliği orantılı ve çift sayı tutar (kodek şartı) |
| `fps=24` | Kare hızını 30'dan 24'e indirir, dosya küçülür, sinematik his korunur |
| `libx264 -crf 32 -preset slow` | Her tarayıcının oynattığı H.264. CRF yükseldikçe dosya küçülür, 32 küçük çerçevede ve arka planda yeterli |
| `-movflags +faststart` | Dosya başındaki meta veriyle indirme bitmeden oynatmayı başlatır |
| `-ss 1 -frames:v 1` | 1. saniyeden tek kare alır, poster görseli (WebP) olur |

HTML'de `mp4` kaynağı, `muted playsinline loop` ve `poster` verilir.

**Ölçüm (gerçek dosyalarla denendi):** V1 ≈ 0,56 MB, V2 ≈ 0,59 MB, toplam ≈ 1,15 MB. VP9/webm de denendi, bu kaynaklarda mp4'ten büyük çıktığı için kullanılmaz. Yeniden çekim yüksek çözünürlüklü olursa değerler yeniden ölçülür.

### 8.2 Görsel

- Ürün panosu (P1) satır/sütun ızgarasıyla **26 kareye** kesilir: 1. satır 8 ekler kutusu, 2. satır 9 yaş pasta, 3. satır 9 kuru pasta ve sütlü/soğuk tatlı. Kare adları `urun-ekler-01.webp` biçimindedir. Gerçek fotoğraflar gelince adlar korunur, içerik değişir.
- Her kare AVIF/WebP, 480/800/1200 px `srcset`.
- EXIF/GPS silinir (`security.md` §7).
- Yer tutucu görseller `products.json`'da `image.temporary: true` ile işaretlenir, alt metinleri görseli anlatır. Yayın kapısında işaret kalmamalı ya da "temsilidir" notu onaylanmalı.

## 9. Gerçek çekim listesi (yayından önce)

| Çekim | Not |
|---|---|
| Cephe, yatay 16:9, gün ışığı ve akşam LED'li | OG görseli ve konum bölümü için |
| Vitrin ve tezgâh, yatay | Gün ışığı, ekran cam yansımasına dikkat |
| Baklava tepsisi, üstten ve yakın | Tek tepsi, çeşit başına bir kare |
| Yaş pasta boyları, aynı zeminde (4–6, 7–8, 10–12 kişilik) | Aynı ışık, 4:5 |
| Ekler, kuru pasta, sütlü tatlı, soğuk lezzetler, ibiza | Ürün başına bir kare |
| Çay ikramı (tulip bardak) ve tezgâhtan servis | "İkram" teması için. Kişi görünüyorsa yazılı rıza |
| Video: 1080p, sabit, 5–10 sn (kapı girişi, tepsi üstü, vitrin) | Telefon yatay veya dikey, sabit tutarak |

## 10. Açık kararlar

| # | Konu | Not |
|---|---|---|
| 1 | Hero başlığı: A, B veya C | `ui-ux.md` §5 |
| 2 | Baklava çeşit adları ve 500 g fiyatları | Kategori sayfası bunsuz yayınlanmaz |
| 3 | Logo dosyası (kemerli yuvarlak logo) | Rozet ve favicon için |
| 4 | "Gaziantepli" ifadesi sitede marka alt başlığı olsun mu | Tabelada var. Resmî ad "Çavuşoğulları Pastahanesi" kalır |
| 5 | Adres yazımı | Karar verildi: **1. Karadut Sokağı No:14**. Google profilinde de aynı yazılır |
| 6 | D2'nin orijinal çözünürlüğü ve yatay cephe çekimi | Hero ve OG için |
| 7 | V1/V2 videolarının yeniden çekimi | İsteğe bağlı iyileştirme |

## 11. İnşa sırasına bağlantı (`insa.md`)

| Faz | Bu dosyadan |
|---|---|
| 3 | §4 palet, §5.1 hareket tokenları, dilim deseni, rozet SVG, medya hattı §8 |
| 5 | §6 bölüm yerleşimi, A1, A3, A4, A5, A9, A10 |
| 6 | A2, A6, A7 |
| 7 | A8 |
| 9–10 | §5.4 hareket azaltma testi, §7 bütçe |
