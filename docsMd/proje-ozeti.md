# Proje Özeti: Çavuşoğulları Pastahanesi Web Sitesi

**Tarih:** 20 Aralık 2026 · **Adres (geçici):** https://cavusogullari.vercel.app · **Kod:** github.com/egesudo/cavusogullari (gizli depo)

Bu belge ne yaptığımızı, nasıl yaptığımızı ve neden böyle seçtiğimizi kısaca anlatır. Ayrıntılar aynı klasördeki diğer belgelerdedir.

## 1. Amaç

Halkalı'daki pastanenin ürünlerini ve fiyatlarını göstermek, müşterinin siparişini hazır bir WhatsApp mesajıyla pastaneye ulaştırmak. Sitede ödeme, üyelik ve veritabanı yoktur.

**Müşterinin yolu:** ürünü ve boyunu seçer → sepete ekler → gel-al veya paket servisi işaretler → WhatsApp'ta hazır gelen mesajı gönderir → tutar ve saat orada onaylanır.

## 2. Faz faz ne yaptık?

| Faz | Ne yaptık | Neden |
|---|---|---|
| 1. Kurulum | React ve Vite ile proje, siteyle gelen yazı tipleri | Hızlı açılır, dış servise bağlı kalmaz |
| 2. Veri | Ürün, fiyat ve işletme bilgileri ayrı dosyalarda | Fiyat tek yerden değişir, her sayfaya yansır |
| 3. Tasarım ve medya | Renkler, düğmeler, görsel ve video işleme | Tutarlı görünüm, küçük dosyalar |
| 4. İskelet | Menü, alt bilgi, 10 sayfa ve "bulunamadı" sayfası | Sayfalar hazır HTML olarak üretilir, hemen açılır |
| 5. Ana sayfa | Tanıtım, öne çıkanlar, yorumlar, harita, sık sorulanlar | İlk bakışta güven ve yönlendirme |
| 6. Katalog | 28 çeşit, gramaj ve boy seçimi, fiyat listesi | Müşteri fiyatı sormadan görür |
| 7. Sepet | Sepet, teslim bilgisi, WhatsApp mesajı | Siparişi eksiksiz ve okunur iletir |
| 8. SEO ve GEO | Başlıklar, yapısal veri, site haritası, paylaşım görselleri | Google ve yapay zekâ araçları siteyi doğru anlasın |
| 9. Yasal ve güvenlik | Gizlilik ve sipariş sayfaları, güvenlik ayarları | KVKK bilgilendirmesi, kötüye kullanıma karşı koruma |
| 10. Kalite | Testler, telefon ve bilgisayar denetimi, hız ölçümü | Yayından önce hatayı yakalamak |
| 11. Yayın | GitHub ve Vercel | Her yükleme siteyi kendiliğinden günceller |

**Yayından sonra:** Instagram hesabı, logo ve dükkân cephesi incelendi. Renkler logonun kırmızı ve yeşiline, tezgâhın siyah granitine göre yenilendi. Ürün görselleri 4 kat büyütülüp netleştirildi. Gerçek logo ve paket servis seçeneği eklendi. Halkalı Meydan şubesi ve Instagram bölümü siteye girdi.

## 3. Önemli kararlar

- **Sunucu ve veritabanı yok.** Sipariş bilgisi yalnızca müşterinin WhatsApp mesajına girer. Saklanmayan veri çalınamaz, aylık sunucu bakımı da gerekmez.
- **Çerez ve izleme yok.** Bu yüzden çerez onayı penceresi de yok. Google Haritalar ancak düğmeye basınca açılır.
- **Videolar sessiz ve en çok 5 saniye.** Bölüm ekrana gelince bir kez oynar. Ham videolarda müşteri sesi olduğu için ses silindi.
- **Kırmızı eylem ve fiyat için, yeşil düğme yalnızca WhatsApp için.** Müşteri nereye basacağını karıştırmaz.
- **Google puanı arama motorlarına işaretlenmedi.** İşletmenin kendi sitesinde bunu yapması Google kurallarında risklidir. Puan sayfada tarihiyle yazar.
- **Instagram'ın hazır kutusu kullanılmadı.** Dış kod ve çerez getirir, siteyi yavaşlatır, üye olmayana kayıt penceresi açar. Yerine siteye uygun bir bölüm var: dükkânın gerçek kareleri, takipçi sayısı ve profile giden düğme.
- **"Ürün görselleri temsilidir" notu var.** Görsellerin çoğu yapay zekâ üretimi, gerçek fotoğraflar gelince not kalkar.

## 4. SEO ve GEO durumu

**SEO** Google gibi arama motorlarında, **GEO** ise ChatGPT, Gemini ve Perplexity gibi araçların cevaplarında doğru görünmek içindir. Altyapısı Faz 8'de kuruldu. Arama motorlarına açılması alan adını bekliyor.

| Hazır | Alan adı girilince kendiliğinden açılır | Bizim dışımızda yapılacak |
|---|---|---|
| Her sayfaya özel başlık ve açıklama | Aramaya kapalı (`noindex`) ayarı kalkar | Google İşletme Profili |
| İşletme, menü, fiyat ve soru-cevap yapısal verisi | Asıl adres etiketi (`canonical`) | Search Console ve Bing kaydı |
| Hazır HTML, fiyat tablosu, sık sorulanlar | Site haritası (10 sayfa) | Yandex ve Apple harita kayıtları |
| Paylaşım görselleri, görsel açıklamaları | Yapısal veride yeni adres | Yeni yorumlar ve güncel fotoğraflar |

**Neden şimdi açmadık?** Google geçici adresi kaydederse, alan adı gelince aynı site iki adreste görünür ve taşıma işi çıkar. Tek ve kalıcı adresle başlamak daha temizdir.

**Eksikler, önem sırasıyla**

1. **Alan adı.** O gelmeden site aramalarda çıkmaz.
2. **Baklava sayfası.** Instagram'da en çok öne çıkan ürün baklava, ama çeşit ve fiyat olmadığı için sayfası yok. "Halkalı baklava" aramasını karşılayacak sayfa budur.
3. **Google İşletme Profili.** Profil var (4,4 puan) ve site ona bağlı. Profilde iki düzeltme gerekiyor: adres **1. Karadut Sokağı No:14** yapılacak, alan adı gelince web sitesi eklenecek. Ad, adres, telefon ve saat siteyle birebir aynı kalmalı.
4. **Gerçek ürün fotoğrafları.**
5. **Ziyaret ölçümü.** Kaç kişinin geldiği ve WhatsApp'a bastığı şu an ölçülmüyor. Çerezsiz bir araç seçilebilir.

Arama sonuçlarında hangi sırada çıkılacağı garanti edilemez. Yeni bir sitenin görünmeye başlaması genellikle haftalar sürer.

## 5. Alan adı alınınca

1. Alan adını Vercel'de projeye ekleyin (Settings → Domains). `www`'li ve `www`'siz adresten biri diğerine yönlensin.
2. `src/data/business.json` içindeki `siteUrl` alanına adresi yazın, örneğin `"https://alanadi.com"`.
3. Değişikliği GitHub'a yükleyin. Vercel siteyi yeniden kurar, yukarıdaki ikinci sütun açılır.
4. Google Search Console ve Bing Webmaster Tools'a siteyi ekleyip site haritasını gönderin.
5. Google Rich Results Test ve PageSpeed Insights ile kontrol edin.
6. Yeni adresi Google İşletme Profili'ne ve Instagram'a ekleyin.

## 6. Sık yapılacak işler

| İş | Nerede |
|---|---|
| Fiyat değiştirme, fiyat güncelleme tarihi (`updatedAt`), ürünü tükendi yapma (`available: false`) | `src/data/products.json` |
| Saat, telefon, adres, unvan ve vergi no | `src/data/business.json` |
| Sık sorulanlar | `src/data/faq.json` |
| Yorumlar | `src/data/reviews.json` |
| Şube adresi ve saati (`branches`), takipçi sayısı ve tarihi (`instagram`) | `src/data/business.json` |
| Dönen vitrinin ürünleri | `src/data/showcase.json` ve `scripts/vitrin.mjs`, sonra `npm run vitrin` ve `npm run media -- vitrin` |
| Gerçek ürün fotoğrafı ekleme | `image-video/urun/` (ad ürün kimliği, kısa kenar en az 600 piksel), sonra `npm run media` |

Her değişiklikten sonra `npm test` ve `npm run build` çalıştırılır, sonra GitHub'a yüklenir. `image-video/` klasörü depoda yoktur, **ayrıca yedekleyin**.

## 7. Yayından önce tamamlanacaklar

- [ ] Gerçek telefonda deneme siparişi
- [ ] Ticari unvan, vergi no ve varsa MERSİS
- [ ] Gizlilik ve sipariş metinlerinin avukat veya mali müşavir kontrolü
- [ ] Ürün bazında alerjen bilgisi
- [ ] Paket servis bölgesi, ücreti ve alt sınırı
- [x] Kuruluş yılının (1985) işletmeye doğrulatılması
- [ ] Hikâyemiz sayfasında fotoğrafı olan ustanın yazılı izni (`security.md` §7)
- [ ] Vercel planının ticari kullanıma uygunluğu
- [ ] GitHub, Vercel ve alan adı hesaplarında iki adımlı doğrulama
