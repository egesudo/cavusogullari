# UI/UX ve Arayüz Denetimi

**Tarih:** 20 Aralık 2026 · **İncelenen sürüm:** `c9204a7` · **Yöntem:** 7 sayfa, telefon (390 px) ve bilgisayar (1280 px) görüntüleri, tarayıcıda ölçüm, kod okuması

## 1. Kısa sonuç

Sitenin temeli sağlam: kimliği belli, hızlı, erişilebilir, sipariş akışı çalışıyor. Eksik olan cila ve birkaç kullanım kolaylığı. En büyük kazanç dört yerde: krem zemin, kategoriler arası geçiş, ürün görseline dokununca büyümesi ve durum değişimlerinin yumuşaması.

## 2. Müşteri gözüyle

| İyi | Sorun | Etkisi |
|---|---|---|
| İlk ekranda ne satıldığı, saat ve sipariş düğmesi belli | "Nasıl sipariş verilir?" telefonda yaklaşık 9 ekran aşağıda | İlk kez gelen, sürecin WhatsApp'ta bittiğini geç öğreniyor |
| Fiyat, boy ve sepet aynı kartta | Bir kategoriden diğerine geçmek için geri dönmek gerekiyor | Pasta alan kişi ekleri görmeden çıkıyor |
| Açık/kapalı bilgisi, yol tarifi ve telefon her sayfada | Ürün görseli küçük ve dokununca bir şey olmuyor | Pasta gözle seçilir, müşteri yakından bakamıyor |
| Gerçek yorumlar, gerçek dükkân görüntüleri | Telefonda üçüncü pasta boyu alt satıra düşüyor | Kart gereksiz uzuyor |
| Üye olmadan, ödeme bilgisi vermeden sipariş | Boy değişince fiyat fark edilmeden değişiyor | Müşteri fiyatın güncellendiğini görmeyebilir |

## 3. Geliştirici gözüyle

| Alan | Bulgu | Kanıt | Durum |
|---|---|---|---|
| Renk | Beyaz kart, neredeyse beyaz zeminde kayboluyor | Kart/zemin kontrastı 1,02 | Düzeltilmeli |
| Renk | Kırmızı yalnızca eylem ve fiyat, yeşil düğme yalnızca WhatsApp | Kural tutarlı uygulanmış | Korunmalı |
| Tipografi | Fraunces başlık, Figtree metin, akışkan H1 (21 Aralık 2026: Instrument Sans, bkz. §12) | Kademeler tutarlı | Korunmalı |
| Boşluk | Bölüm aralıkları tek değişkenden geliyor | `--bosluk-bolum` | Korunmalı |
| İkon | Aynı set farklı kalınlıkta görünüyor | Çizgi 1,17 ile 3,21 px arasında | Düzeltilmeli |
| İkon | Üç simge yanlış okunuyor | Yol tarifi "gönder" uçağı, çay bardağı satranç taşı, pasta dilimi yazıcı gibi | Düzeltilmeli |
| İkon | Dış bağlantıda iç bağlantı oku var | "Google'da tüm yorumlar" | Düzeltilmeli |
| Etkileşim | Renk değişimleri bir anda oluyor | Ana sayfada 51 öğenin 39'unda geçiş yok | Düzeltilmeli |
| Hareket | Pencere ve menü aniden açılıp kapanıyor, sayfa geçişi yok | Planlanan A7 ve A13 yapılmamış | Düzeltilmeli |
| Erişilebilirlik | Klavye, odak, kontrast, hareket azaltma | Denetimler temiz | Korunmalı |
| Uyum | 320–1280 px arası taşma yok | 6 genişlikte 6 sayfa | Korunmalı |
| Hız | Yavaş 4G'de ana içerik yaklaşık 2 sn, düzen kayması 0 | Önceki ölçüm | Korunmalı |

## 4. İsteklerin değerlendirmesi

**Krem zemin: evet, ama yalnızca zeminde.** İlk tasarım kahve ve krem ağırlıklıydı ve markaya uymadığı için bırakıldı. Bu yüzden logo kırmızısı, yeşil ve granit siyahı aynen kaldı. Ürün kartları beyaz kalır: fotoğrafların zemini açık gri, krem kart üstünde kirli görünürler.

**İkonlar:** ilk öneri mevcut setin onarımıydı. Kullanıcı kararıyla Lucide'a geçildi (§8).

**Animasyon: daha çok değil, daha anlamlı.** Her hareket bir sebep-sonuç göstermeli. Kullanıcı kararıyla Motion eklendi (§8). JS çalışmazsa içerik hareketsiz ama eksiksiz görünür.

## 5. Önerilen İşler

Değer, emek ve risk 1–5 arası puanlandı.

| Sıra | İş | Değer | Emek | Risk | Karar |
|---|---|---|---|---|---|
| 1 | Krem zemin, sıcak gölge, kart ayrışması | 5 | 1 | 1 | Yapıldı |
| 2 | Kategori sayfalarında kategori çubuğu | 5 | 1 | 1 | Yapıldı |
| 3 | Ürün görseline dokununca ayrıntı, pencerede büyük görsel | 5 | 2 | 1 | Yapıldı |
| 4 | Düğme, bağlantı, kart ve menüde yumuşak durum geçişi | 4 | 2 | 1 | Yapıldı |
| 5 | "Nasıl sipariş verilir?" bölümünü öne alma | 4 | 1 | 1 | Yapıldı |
| 6 | Sayfa, pencere ve sepet geçişleri (açılış ve kapanış) | 4 | 3 | 2 | Yapıldı |
| 7 | İkonlarda eşit çizgi, üç simgenin yeniden çizimi, dış bağlantı simgesi | 4 | 2 | 1 | Yapıldı |
| 8 | Boy seçicinin kısalması ("Kaç kişilik?" 4–6, 7–8, 10–12) | 3 | 1 | 1 | Yapıldı |
| 9 | Fiyat değişince kısa vurgu | 3 | 1 | 1 | Yapıldı |
| 10 | Bölüm başlıklarının kaydırınca belirmesi | 3 | 1 | 1 | Yapıldı |
| 11 | Gerçek ürün fotoğrafları | 5 | 4 | 1 | İşletmeyi bekliyor |
| 12 | Baklava sayfası | 5 | 2 | 1 | Çeşit ve fiyat bekleniyor |
| 13 | Sepette şube seçimi | 3 | 2 | 2 | İşletmenin cevabı bekleniyor |

## 6. Bilerek yapılmayanlar

- **Motion'ın React paketi:** telefona ~45 KB yükler. Aynı efektler küçük çekirdekle yapıldı.
- **Katalogda kartların tek tek belirmesi:** alışveriş yapanı bekletir.
- **Paralaks, özel imleç, kaydırmayı ele geçirme:** süs, ayrıca hareket hassasiyeti olanı rahatsız eder.
- **Krem kartlar, kahverengi düğmeler:** marka renklerini zayıflatır.
- **Karanlık mod:** talep yok, her rengin ikinci kez tasarlanmasını gerektirir.

## 7. Uygulama sonrası ölçümler

| Ölçüm | Önce | Sonra |
|---|---|---|
| Beyaz kart / zemin kontrastı | 1,02 | 1,08, ayrıca sıcak gölge |
| Kırmızı metin / zemin kontrastı | 6,06 | 5,17 (sınır 4,5) |
| Geçişi olmayan etkileşimli öğe, ana sayfa | 39 / 51 | 0 / 52 |
| Geçişi olmayan etkileşimli öğe, Yaş Pasta | 32 / 44 | 0 / 58 |
| İkon çizgi kalınlığı | 1,17–3,21 px | her boyda 1,75 px |
| Ana içeriğin görünmesi, yavaş 4G, telefon (5 ölçümün ortancası) | 2,54 sn | 2,29 sn (fark ölçüm oynaması içinde) |
| Düzen kayması | 0 | 0 |
| Yeni bağımlılık | – | 0 (sonra §8) |

Uygulama sırasında çıkan ve düzeltilen iki sorun:

- Büyük ürün görseli, telefonda "Sepete ekle" düğmesini ekranın altına itti. Fiyat ve düğme pencerenin altına sabitlendi.
- Sepetin kapanış hareketi telefonda klavye odağını kaybettiriyordu. Odak artık içeriğe geçiyor.

## 8. İkon paketi, animasyon kütüphanesi ve PWA (20 Aralık 2026)

| Ne | Nasıl | Pastaneyle bağı |
|---|---|---|
| Lucide | 22 hazır ikon, 4 yerel çizim | Pasta dilimi, kurabiye, tatlı; ekler, baklava ve ince belli bardak elle çizildi |
| Motion çekirdeği | `src/lib/effects.ts` | Baklava dilimi sepete uçar, tabela kaydırdıkça döner, asılı tabela sallanır, hareketler hamur gibi yumuşaktır |
| PWA | `scripts/sw.js`, manifest `standalone` | Ana ekrandan uygulama gibi açılır, internetsiz de gezilir |

| Ölçüm | Önce (`926a81f`) | Sonra |
|---|---|---|
| JS (gzip) | 110 KB | 122 KB |
| Ana içerik, ilk ziyaret (yavaş 4G, 2 kat yavaş işlemci, 5 ölçümün ortancası) | 1,18 sn | 1,35 sn |
| Düğmelerin hazır olması | 3,08 sn | 3,03 sn |
| Düzen kayması | 0 | 0 |

§7'deki 2,5 sn civarı değerler, ekran boyutunu yanlış hesaplayan eski ölçüm yöntemine aittir; yalnızca kendi aralarında karşılaştırılabilir.

Yolda çıkan ve düzeltilenler: Motion gizli öğede hata fırlatıp sepeti bozabiliyordu (gizli öğe artık atlanır); çevrimdışı kopya ilk yüklemeyle yarışmasın diye sayfa açıldıktan 6 saniye sonra indirilir.

## 9. Açılış ekranı ve premium görünüm (20 Aralık 2026)

Karar: altyapı, sepet ve WhatsApp akışı korunur, görünüm büyür ve sakinleşir.

| Ne | Nasıl |
|---|---|
| Açılış ekranı | Siyah granit ve altın, logo, 8 pastane çizimi. Ana sayfada, ziyaret başına bir kez, yaklaşık 2 sn. Dokununca geçilir |
| Tipografi ve boşluk | Bölüm başlıkları `--metin-h2`, ana başlık `--metin-vitrin`, bölüm arası en çok 8rem |
| Özel gün pastası | `/ozel-gun-pastasi`: gün, kişi sayısı, örnek pasta, tarih, yazı. Fiyat vermez, WhatsApp'tan sorar |
| Hikâyemiz | `/hakkimizda`: 1985, usta, "Bizde bir gün", müşteri sözü ve büyüyen "Dükkândan kareler" |

| Ölçüm (yavaş 4G, 2 kat yavaş işlemci, 5 ölçümün ortancası) | Önce (`c8566a5`) | Sonra |
|---|---|---|
| JS (gzip) | 120 KB | 124 KB |
| Ana içerik, açılış ekranının altında | 1,32 sn | 1,33 sn |
| Düğmelerin hazır olması | 3,07 sn | 3,47 sn |
| Düzen kayması | 0 | 0 |

İlk ziyarette sayfa, açılış ekranı kalkınca görünür: hızlı bağlantıda yaklaşık 2 sn, yavaş bağlantıda 3 sn'nin biraz üzeri.

Yolda çıkan ve düzeltilen: "hareketi azalt" açıkken ana sayfa yana kayıyordu (ekran okuyucu metni yorum şeridinden taşıyordu).

İşletme doğruladı: kuruluş 1985; doğum günü, nişan ve düğün pastası yapılıyor. Beklenen: özel gün pastasının kaç gün önceden istendiği, ustanın fotoğraf izni.

## 10. Genel denetim ve Faz A (21 Aralık 2026)

**Ölçüm (11 sayfa, yavaş 4G ve 4 kat yavaş telefon):** düzen kayması her sayfada 0, ana içerik 1,2–2,7 sn, sayfa 290–490 KB. Güvenlik, klavye, okunurluk, bağlantı ve üst veri denetimleri temiz. Açılışta takılma 0,5–2 sn (tek parça 133 KB JS, 62 KB'ı React): Faz B. Ana sayfa telefonda 15,4 ekran: Faz C.

**Faz A'da yapılanlar**
- Görseller içerik özetli adla `images/v/` altına taşındı (yeniden kodlanmadan, 348 dosya). Bir yıl önbellekte kalır, görsel değişince adres de değişir. Aynı girdiden aynı bayt çıktığı doğrulandı, yani özet boşuna değişmez.
- Logoya 160 px boy eklendi, her yerde kendi genişliğine göre seçilir: telefonda 320 yerine 160 px iner.
- Tokenlar: ham renkler (13), elle yazılmış yazı boyları (4) ve harf aralıkları (3), gölgeler ve katman sırası `tokens.css`'e alındı. Kuralı koruyan 4 test eklendi.
- Bileşende yazılı adres ("Karadut Sokağı") ve sabit kapanış saati ("gece yarısı") veriye bağlandı.
- Vite 8.4.5 yamasına geçildi.
- Doğrulama: 7 sayfa, 2 genişlik, görseller gizli, canlıyla piksel karşılaştırması. Fark yalnızca değişen Hikâyemiz cümlesinde, gerisi aynı.

## 11. Canlı pasta (21 Aralık 2026)

Ana sayfadaki Özel gün bölümünde fotoğrafın yerine, seçtikçe değişen bir çizim pasta geldi. Kullanıcı kararı: canlı tezgâh, form sayfasında da aynı pasta, yazı krema el yazısı gibi.
- Gün seçilince süs değişir: doğum günü mum, nişan kalp ve yüzük, düğün kurdele ve çiçek, yıl dönümü iki kalp, başka gün çilek. Kişi sayısı kat sayısını belirler (1–3). Yazı alt katın gövdesine, sosun altına sığacak boyda, gerekirse iki satır yazılır.
- Ekrana girince katlar sırayla oturur, sos akar, süs ve yazı gelir (1,6 sn). Mumlar titrer. Hareket azaltılmışsa ve footer anahtarı kapalıysa bitmiş hâliyle durur.
- Telefonda pasta seçimlerle yazı kutusunun arasındadır, yazarken görünür. Geniş ekranda sağdadır.
- "Devamını anlatın" seçimleri forma taşır (yalnızca bellekte, bir kez). Formda da aynı pasta özetin üstünde durur, seçilen örnek pasta küçük kare olarak satırında görünür.
- Doğrulama: 7 birleşim, 6 genişlik taşma yok, CSP 12 sayfa temiz, okunurluk ve klavye temiz, 100 test.

## 12. Tipografi: resmî ve premium (21 Aralık 2026)

**İnceleme:** Fraunces yalnızca kalınlık ekseniyle yüklüydü, optik boy 14'te (küçük metin ayarı) sabitti: büyük başlık tombul ve yumuşak görünüyordu. Başlıklar 600 kalınlıktaydı. Figtree yuvarlak ve samimi, kurumsal ağırlığı azdı. Bölümlerde üst etiket yoktu.

**Yapılanlar**
- Fraunces optik boy eksenli dosyaya geçti (yumuşak ve oynak harfler kapalı). Başlık kalınlığı 600'den 500'e indi (`font-zarif`, 35 yer), büyük başlıkta harf aralığı biraz sıkı.
- Gövde Figtree yerine Instrument Sans. Eski font dosyaları kaldırıldı.
- 13 bölüme üst etiket (LEZZETLERİMİZ, ÖZEL GÜN PASTASI…). Türkçe büyük harf doğru (VİTRİNDEN).
- Fiyat ve tablo rakamları eşit genişlikte. Paylaşım görselleri yeni fontla yeniden üretildi.

**Plandan sapmalar**
- Gerçek İtalik eklenmedi: servis çalışanı her font dosyasını herkese indirdiği için +86 KB olurdu.
- Yazı ölçeği değiştirilmedi: mevcut boylar ölçüldü, 1,25 oranına zaten yakın (20, 24, 30, 52, 64 px). Değiştirmek her sayfanın düzenini oynatırdı.
- Yük: sayfa başına +60–66 KB (bütçe +60). Düzen kayması 0, ilk görünme süresi kötüleşmedi.

**Doğrulama:** Türkçe harfler iki fontta var, `₺` yalnızca Fraunces'ta (önceki gibi). 6 genişlikte taşma 0, CSP 12 sayfa temiz, okunurluk ve klavye temiz (bilinen iki yanlış alarm), 100 test.

## 13. Özel gün ve Sık sorulanlar: zarif yeniden tasarım (21 Aralık 2026)

- **Sık sorulanlar:** Üst etiket iki sütunlu ızgarada ayrı hücreye düşüp başlığı sağa itmişti (§12'nin hatası). Bölüm yeniden kuruldu: solda yapışkan başlık bloğu, açıklama ve "WhatsApp'tan sorun"; sağda koyu krem zemin üstünde beyaz kart, numaralı serif sorular, ince çerçeveli artı düğmesi (açılınca çarpı). Cevap destekleyen tarayıcıda yumuşak açılır; hareket azaltılmışsa ve footer anahtarı kapalıysa anında. Arama motoru için SSS verisi aynı.
- **Özel gün:** Seçimler numaralı üç adım (01 gün, 02 kişi, 03 yazı), aralarında ince çizgi. Yazı kutusu alt çizgili serif. Kemerin içinde ince altın iç çerçeve ve "Taslak çizim" notu. Pastaya sütlü çikolata tonunda gölge ve ışık şeridi, standa altın parlaklık.
- **Seçim düğmeleri (sitenin her yerinde):** 2 px yerine 1 px çerçeve, yarı kalın yerine orta kalınlık. `ChipGroup` isteğe bağlı `step` alır.
- Doğrulama: taşma yok (6 genişlik), CSP 12 sayfa, okunurluk ve klavye temiz, 100 test.

## 14. Premium ama samimi: yol haritası 1–6 (22 Aralık 2026)

Kullanıcı kararları: footer çizimleri tek rafta, "İçeri buyurun" ile yorumlar birleşir, teşekkür ekranı ("Bizi tercih ettiğiniz için teşekkürler, afiyet olsun!"), ana sayfayı kısaltan dört öneri.

- **Tutarlılık:** Üst etiket, başlık ve açıklama 13 yerde elle yazılıydı (§13'teki SSS hatası buradan çıkmıştı). Hepsi `SectionHeading` bileşenine geçti, tek kutuda durur, açıklama aralığı her yerde aynı. Sürekli dönen hareketler sayıldı: yorum şeridinin yanındaki buhar bölümle birlikte kalktı, kalanlar zaten ayrı ekranlarda.
- **Özel gün:** Kemer ekran yüksekliğine sığar ve geniş ekranda adımlar boyunca yerinde durur. Tek ve iki katlı pasta biraz büyür, örnek yazı okunur tonda, gün seçenekleri geniş ekranda eşit üç sütun.
- **Footer:** Yedi çizim tek sırada, ince altın rafın üstünde (telefonda beşi). Desen daha silik, adresler düz satır kırılır. Telefonda "Lezzetler" ve "Bilgi" başlığa dokununca açılır.
- **Hız:** Hidrasyon geçiş önceliğinde (tek uzun iş yerine küçük parçalar). Sepet paneli ve ürün penceresi ayrı dosyada, sayfa oturunca boşta iner. React ayrı dosyada, site güncellenince önbellekte kalır. Ölçüm (yavaş 4G, 4 kat yavaş telefon, eski ve yeni sırayla 4 tur, medyan): kategori sayfası takılma 700 → 245 ms, iletişim 677 → 167 ms. Ana sayfada açılış ekranı yüzünden ölçüm güvenilir değil. Kalan yük çoğunlukla ilk yerleşim hesabı (sayfa uzunluğu).
  - Denenip geri alınan: ekran altı bölümleri sonradan çizmek (`content-visibility`). Ana sayfada ölçülebilir kazanç vermedi, ek yerleşim turları ekledi.
  - Yapılmayan: özel gün formu ve galerinin ayrı dosyaya alınması. İkisi küçük (8 KB), ilk HTML'de oldukları için ayrı yüklemek hidrasyonu karmaşıklaştırırdı.
- **Mobil ritim (390 px):** Ana sayfa 15,4 → 13,2 ekran. "Öne çıkanlar" yana kaydırılır. Yorumlar "İçeri buyurun" içinde. Baklava videosu ve Instagram tek koyu bölümde (`InstagramStrip`). Telefonda konumda harita yok (İletişim sayfasında var). SSS'de 4 soru, kalanı "Tüm soruları göster" ile aynı yerde açılır, arama motoru verisi aynı. Videolar telefonda kare. Açılış ekranı 2 → 1,5 sn, dokunan beklemez.
- **Müşteri ilişkisi:** Sepette ve özel gün formunda WhatsApp açılınca teşekkür ekranı; "WhatsApp açılmadıysa yeniden açın", sepette "Siparişe dön" ve "Sepeti boşalt". Cevap süresi sözü yok. Yorum şeridinin altında "Siz de yorum bırakın" (Google'ın yorum yazma penceresi).
- **Doğrulama:** 11 sayfa × 6 genişlik ve sepet paneli taşma yok, konsol hatası yok. CSP 12 sayfa temiz, okunurluk ve klavye temiz (bilinen iki yanlış alarm), 100 test. Sepette ve formda teşekkür akışı denendi (WhatsApp'a gidilmeden). Gerçek telefon ve Safari denenmedi.
- **Hedeften sapma:** Ana sayfa için 11 ekran hedefine ulaşılmadı (13,2). Daha fazlası içerik çıkarmayı gerektirir.
