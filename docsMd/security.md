# Güvenlik ve Yasal Uyum: Çavuşoğulları Pastahanesi

**Sürüm:** taslak v1 · **Tarih:** 20 Aralık 2026
Backend, veritabanı ve üyelik olmadığı için saldırı yüzeyi küçüktür. Asıl riskler: **hesap/alan adı ele geçirilmesi, bağımlılık zinciri, üçüncü taraf istekleri, veri sızıntısı (görsel metaverisi)**. Hukuki maddeler genel bilgidir. Yayından önce avukat veya mali müşavir teyidi alınmalıdır.

## 1. Tehdit modeli

| Risk | Olasılık | Etki | Ana önlem |
|---|---|---|---|
| Hosting/GitHub/alan adı hesabının ele geçirilmesi | Orta | Yüksek | 2FA, ayrı işletme e-postası, kurtarma kodları |
| Zararlı npm paketi / zafiyetli bağımlılık | Orta | Yüksek | Lockfile, `npm audit`, az paket |
| Üçüncü taraf betik (XSS) | Düşük | Yüksek | Dış betik yok, katı CSP |
| Benzer alan adıyla sahte site (phishing) | Düşük | Orta | `.com` + `.com.tr` kaydı, resmî profillere bağlantı |
| Fotoğraflardan konum/cihaz bilgisi sızması | Orta | Orta | EXIF temizliği |
| WhatsApp numarasına spam | Orta | Düşük | WhatsApp Business engelleme ve karşılama mesajı |
| Kullanıcı girdisiyle mesaj/URL bozma | Düşük | Düşük | Uzunluk sınırı, kodlama |

## 2. Hesap ve alan adı güvenliği

- [ ] GitHub, hosting, alan adı kayıt firması ve Google (GBP) hesaplarında **2FA** (mümkünse uygulama/anahtar tabanlı)
- [ ] İşletmeye ait ortak e-posta ile kayıt. Kişisel e-postaya bağımlı olma
- [ ] Kurtarma kodları çevrimdışı güvenli yerde. En az **iki yönetici** (biri yedek)
- [ ] Alan adı: transfer kilidi + otomatik yenileme, yenileme e-postası takipte
- [ ] Alan adının yazım benzerleri (`.com.tr` / `.com`) kayıt altına alınır

## 3. HTTP güvenlik başlıkları (`vercel.json`)

```
/(.*)
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
  Cross-Origin-Opener-Policy: same-origin
  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; media-src 'self'; font-src 'self'; connect-src 'self'; frame-src https://www.google.com; object-src 'none'; form-action 'none'; base-uri 'self'; frame-ancestors 'none'
```

| Başlık / direktif | Ne yapar |
|---|---|
| `Strict-Transport-Security` | Tarayıcıyı bir yıl boyunca yalnızca HTTPS kullanmaya zorlar |
| `X-Content-Type-Options: nosniff` | Dosya türünün tarayıcı tahminiyle yanlış yorumlanmasını engeller |
| `Referrer-Policy` | Dış sitelere yalnızca alan adını gönderir, tam adresi göndermez |
| `Permissions-Policy` | Kamera, mikrofon, konum, ödeme API'lerini kapatır |
| `default-src 'self'` | Aksi belirtilmedikçe her şey yalnızca kendi alan adından yüklenir |
| `script-src 'self'` | Dış veya satır içi betik çalışmaz (JSON-LD veri bloğu etkilenmez) |
| `style-src 'self'` | Satır içi stil de kapalı. Bileşende `style={{}}` kullanılmaz, Tailwind sınıfı yazılır |
| `img-src ... data:` | Görseller kendi alanından, küçük `data:` ikonlar serbest |
| `frame-src https://www.google.com` | Yalnızca Google Haritalar iframe'ine izin verir |
| `form-action 'none'` | Hiçbir form dışarı gönderilemez (sitede form gönderimi yok) |
| `base-uri 'self'` | `<base>` etiketiyle bağlantı kaçırmayı engeller |
| `frame-ancestors 'none'` | Siteyi başka sayfaların içine gömmeyi (clickjacking) engeller |

Notlar: `wa.me` bağlantıları form değil, normal yönlendirmedir, CSP'ye takılmaz. Prerender çıktısı satır içi betik üretirse hash eklenir. **Build sonrası tarayıcı konsolunda CSP ihlali kalmayana kadar test edilir.** `npm run preview` aynı başlıklarla çalışır.

## 4. Bağımlılık ve kod güvenliği

- [x] `package-lock.json` repoda, kurulum `npm ci` ile
- [ ] Her build'de `npm audit --omit=dev`: yüksek/kritik açık varken yayın yok
- [x] Dependabot veya Renovate etkin
- [x] Paket sayısı asgari. Eski/bakımsız paket eklenmez
- [x] CDN'den betik/CSS/font **yok**. Hepsi paketle gelir (gerekirse SRI)
- [ ] ESLint: `dangerouslySetInnerHTML` ve `eval` yasak
- [ ] Repoda anahtar/parola/token yok. `.env` `.gitignore`'da. GitHub secret scanning + push protection açık

## 5. WhatsApp entegrasyonu ve girdi güvenliği

- Hedef alan adı sabit: yalnızca `https://wa.me/`. Numara `business.json`'dan gelir, URL'den veya kullanıcıdan gelmez.
- Kullanıcı girdileri (ad, not, pasta yazısı): uzunluk sınırı (not 200, yazı 60), kontrol karakteri temizliği, `encodeURIComponent` ile kodlama.
- Girdi hiçbir zaman HTML olarak basılmaz. React'in otomatik kaçışı yeterlidir.
- Dış bağlantılar `rel="noopener noreferrer"` ile açılır.
- Sipariş bilgileri **sunucuya gitmez**. Yalnızca müşterinin cihazında mesaj metnine girer.
- Numara (0542 327 34 27) şu an Business değil. **Yayından önce WhatsApp Business'a geçilir.** Geçişten sonra: karşılama mesajı, meşgul saat mesajı, istenmeyen numaraları engelleme, ekip hesabı varsa 2FA (iki adımlı doğrulama).

## 6. Gizlilik ve KVKK

| Konu | Karar |
|---|---|
| Kişisel veri toplama | Yok (üyelik, veritabanı yok; sepet ve özel gün pastası alanları yalnızca WhatsApp mesajını yazar). `/gizlilik` sayfasında bu açıkça yazılır |
| Çerez | Zorunlu olmayan çerez kullanılmaz, onay banner'ı gerekmez. Analitik eklenirse çerezsiz olanı seçilir |
| Google Haritalar | Tıklayınca yüklenen kapak. Kullanıcı tıklamadan Google'a istek gitmez |
| Fontlar | Self-host, Google Fonts'a istek yok |
| Mesaj içeriği | Müşteri WhatsApp'ta yazışınca işlemeyi WhatsApp/işletme yürütür. Aydınlatma metninde belirtilir |
| Aydınlatma | Kısa KVKK aydınlatma/gizlilik metni, veri sorumlusu olarak işletme bilgileri |

## 7. Medya güvenliği ve haklar

- [x] Tüm görsellerden **EXIF/GPS metaverisi silinir** (`exiftool -all= dosya.jpg` veya derleme adımında `sharp`)
- [ ] Müşteri veya çalışan yüzü belirgin görünen fotoğraf/videolarda **yazılı rıza**
- [ ] Yalnızca işletmeye ait veya lisanslı görsel/müzik/video. Başkasının fotoğrafı, internetten alınmış stok görsel kullanılmaz
- [x] Videolardan **ses kanalı silinir** (iç mekân kayıtlarında müşteri konuşmaları olabilir). Müşteri yüzü seçilebiliyorsa kırpılır veya bulanıklaştırılır
- [ ] Yapay zekâ üretimi görsel/video yalnızca tasarım yer tutucusudur. Gerçek ürünü temsil etmiyorsa yayında kullanılmaz (yanıltıcı reklam riski). Kullanılacaksa işletme onayı ve "görseller temsilidir" notu şart
- [ ] Yorumlar: soyad kısaltılır, tarih yazılmaz, Google kaynağı belirtilir, çalışan adı geçen yorum için onay (`mimari.md` §5.4)

## 8. Yasal ve ticari uyum (teyit gerekli)

| Konu | Yapılacak |
|---|---|
| **Fiyat gösterimi** | Fiyatlar TL ve KDV dahil. Gramaj/boy açık yazılır. Fiyat değişince `products.json` güncellenir ve "Son güncelleme" tarihi değişir. Tüketici mevzuatındaki fiyat bilgisi kuralları açısından teyit |
| **Mesafeli satış** | Sipariş uzaktan (WhatsApp) alındığı için `/siparis-bilgilendirme` sayfasında teslim, ödeme, iptal ve **cayma hakkı istisnaları** (çabuk bozulan ve kişiye özel hazırlanan ürünler) açıkça belirtilir. Teslim şekli şimdilik yalnızca gel-al, kurye eklenince bölge, ücret ve süre de yazılır |
| **Hizmet sağlayıcı bilgisi** | Footer'da ticari unvan, vergi no/MERSİS, adres, telefon (6563 sayılı Kanun açısından iyi uygulama, teyit) |
| **Alerjen** | Ürün kartında alerjen ikonları + sayfada genel uyarı: "Ürünlerimiz süt, gluten, yumurta, fındık, fıstık ve susam içerebilir veya bu maddelerle aynı ortamda üretilebilir." (Gerçek içerik üretim bilgisine göre yazılır) |
| **Yorum kullanımı** | Google yorumlarının metni, yazarın adı ve Google'ın içerik kuralları açısından bkz. §7. Şüphede puan + bağlantı ile yetinilir |
| **Marka ve görsel hakları** | WhatsApp ve Google logoları resmî kullanım kurallarına göre |
| **Puan beyanı** | "4,4 ★" ifadesi tarihle ("Aralık 2026 itibarıyla") ve kaynakla verilir. Toplam yorum sayısı doğrulanmadan yazılmaz |

## 9. Yayın öncesi kapı (hepsi geçmeli)

- [ ] securityheaders.com veya Mozilla Observatory: **A** veya üzeri
- [ ] `npm audit`: yüksek/kritik yok
- [x] Tarayıcı konsolunda CSP/karışık içerik hatası yok
- [ ] Görsellerde EXIF yok, kişi rızaları dosyada
- [ ] `/gizlilik` ve `/siparis-bilgilendirme` yayında, footer bilgileri dolu
- [ ] 2FA tüm hesaplarda açık, yedek yönetici tanımlı

## 10. Yayın sonrası

- Uptime izleme (UptimeRobot vb., ücretsiz), kesinti e-postası işletme adresine
- Search Console "Güvenlik sorunları" uyarıları açık
- Üç ayda bir: `npm audit`, bağımlılık güncellemesi, alan adı ve hesap erişim kontrolü
- Sorun halinde: hosting panelinden **önceki sürüme geri dön**, parolaları ve oturumları sıfırla
