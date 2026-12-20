# Plan: Çavuşoğulları Pastahanesi Web Sitesi

**Sürüm:** taslak v1 · **Tarih:** 20 Aralık 2026
**Okuma sırası:** `plan.md` (bu dosya) → `mimari.md` → `ui-ux.md` → `seo-geo.md` → `security.md` → `insa.md`

## 1. Verilen kararlar

| # | Karar | Kaynak |
|---|---|---|
| 1 | Amaç: ürün kataloğu, tanıtım, görsel, resmiyet; sipariş WhatsApp Business'tan | Kullanıcı |
| 2 | Ürün türleri: Yaş Pasta, Kuru Pasta, Sütlü Tatlılar, Tatlılar & Ekler | Kullanıcı |
| 3 | Fiyatlandırma gramaj bazlı, fiyatlar sitede | Kullanıcı |
| 4 | Hazır WhatsApp mesajlarıyla sipariş | Kullanıcı |
| 5 | Google yorumları otomatik kayan şerit | Kullanıcı |
| 6 | İç/dış mekân görselleri ve videoları kullanıcı verecek, tasarım bunlardan türetilecek | Kullanıcı |
| 7 | Modern, sade, kullanıcı dostu, güvenilir. Yasal uyum, SEO ve GEO baştan | Kullanıcı |
| 8 | Dosyalar: mimari, ui-ux, seo-geo, plan, security + inşa dosyası. Adım adım ve token tasarruflu | Kullanıcı |
| 9 | Resmî ad: **Çavuşoğulları Pastahanesi** | Kullanıcı |
| 10 | Sipariş şimdilik **0542 327 34 27** numarasına gider. Numara henüz WhatsApp Business değil, yayından önce geçiş yapılacak | Kullanıcı |
| 11 | Yaş pasta **boy/kişilik** fiyatlı | Kullanıcı |
| 12 | Teslimat: karar verilmedi, şimdilik yalnızca **gel-al**. Kurye sonra eklenebilir (`delivery.courier` bayrağı) | Kullanıcı |
| 13 | Fiyatlar: yaş pasta 4–6 kişilik 1.450 ₺, 7–8 kişilik 1.800 ₺, 10–12 kişilik 2.000 ₺. 500 g için: kuru pasta 750 ₺, soğuk lezzetler 1.050 ₺, ekler 800 ₺, ibiza 900 ₺, sütlü tatlılar 340 ₺ | Kullanıcı |
| 14 | Gramaj seçenekleri: 500 g ve 1 kg. Soğuk baklava "Soğuk Lezzetler" grubunda | Kullanıcı |
| 15 | Ana yaratıcı yön: **Tepsi ve baklava dilimi** (`tasarim-yonu.md`) | Kullanıcı |
| 16 | Hero: cephe fotoğrafı + hafif hareket | Kullanıcı |
| 17 | Yapay zekâ üretimi görseller **geçici yer tutucu**, yayından önce gerçekleriyle değişir | Kullanıcı |
| 18 | **Baklava** 5. kategori olarak eklenir | Kullanıcı |

## 2. Varsayımlar (cevaplanmadığı için ben seçtim, değiştirmek serbest)

| # | Varsayım | Neden | Alternatif |
|---|---|---|---|
| A1 | Çok sayfalı statik site (ana + 4 kategori + hakkımızda + iletişim + yasal) | Kategori başına ayrı URL, arama ve yapay zekâ görünürlüğü için güçlü | Tek sayfa + prerender |
| A2 | Seçilmiş 6 yorum, soyadı kısaltılmış, tarihsiz, Google bağlantılı | Kişisel veri ve içerik riski düşük | Sadece puan + bağlantı |
| A3 | Sepet + hazır mesaj | Gramaj/boy seçimiyle uyumlu, müşteri için en kolay | Ürün başı "sipariş ver" |
| A4 | V1'de splash, 3D ve ağır animasyon yok | Mobil hız ve SEO | Hafif, atlanabilir splash |
| A5 | Ürün detayı modal, ayrı URL yok | Daha az sayfa, daha hızlı teslim | V2: ürün başı URL |
| A6 | Tatlılar & Ekler tek kategori (Soğuk Lezzetler, Ekler, İbiza Tatlı) | Verilen fiyat grupları bu üçünü bir arada gösteriyor | Ayrı "Şerbetli/Baklava" kategorisi |
| A7 | V1'de 6 ürün grubu kartı, çeşit adları sonradan | Elimizde yalnızca grup fiyatları var, uydurma çeşit yazmamak için | Çeşit bazlı kartlar |
| A8 | 1 kg fiyatı = 500 g fiyatının 2 katı | İşletme yalnızca 500 g fiyatı verdi | 1 kg için ayrı fiyat |

## 3. Açık sorular ve eksik bilgiler

🔴 inşayı bloke eder · 🟡 ilgili faza kadar gerekir · 🟢 yayından önce

| # | Seviye | Soru / eksik | Kimden |
|---|---|---|---|
| 1 | ✅ | **Çözüldü:** resmî ad "Çavuşoğulları Pastahanesi" (tabela ve vergi levhası yazımı yayından önce aynı mı diye bakılır) | Kullanıcı |
| 2 | 🟡 | **Çeşit adları ve kısa tanımlar alındı (28 çeşit).** Sütlü tatlılar adetle satılır (2026-12-20). Aile Boyu Karışık Ekler ve Muzlu İbiza eklendi. Eksik: alerjen bilgisi, 7–8 kişilik pastalardan 2'sinin adı | İşletme |
| 3 | ✅ | **Çözüldü:** yaş pasta 4–6 kişilik 1.450 ₺, 7–8 kişilik 1.800 ₺, 10–12 kişilik 2.000 ₺ | Kullanıcı |
| 4 | 🟢 | **Geçici çözüm:** sipariş 0542 327 34 27'ye gider. Yayından önce numara WhatsApp Business'a geçirilir (karşılama ve meşgul saat mesajı) | İşletme |
| 5 | 🟢 | **Şimdilik yalnızca gel-al.** Kurye eklenirse: bölge, ücret, minimum tutar, `delivery.courier` bayrağı açılır | İşletme |
| 6 | 🟡 | Ön sipariş süresi (özellikle yaş pasta için) | İşletme |
| 7 | ✅ | **Çözüldü:** B, "Halkalı'nın tatlı durağı." | Kullanıcı |
| 8 | 🟡 | **Geçici çözüm:** logo dosyası yok, yazı logosu ve baklava rozeti kullanılıyor (`src/components/Logo.tsx`). Gerçek logo gelirse değişir | İşletme |
| 9 | 🟡 | Hikâye: kuruluş yılı, ustalar, kökeni, imza ürünler | İşletme |
| 10 | 🟢 | Ticari unvan, vergi no, MERSİS | İşletme / mali müşavir |
| 11 | 🟢 | Alan adı (örn. `.com` / `.com.tr`) ve hosting tercihi | Kullanıcı |
| 12 | 🟢 | Google Maps paylaşım/yerleştirme bağlantısı, Instagram bağlantısı | İşletme |
| 13 | 🟢 | Toplam Google yorum sayısı (yalnızca doğrulanırsa yazılır) | İşletme |
| 14 | 🟢 | Çalışan adı içeren yorum (r4) için onay | İşletme |
| 15 | 🟢 | Eğitim botlarına (GPTBot vb.) izin: evet/hayır | İşletme |
| 16 | ✅ | **Çözüldü:** fiyatlar KDV dahil (20 Aralık 2026) | Kullanıcı |
| 17 | ✅ | **Çözüldü:** 1 kg = 500 g fiyatının iki katı (20 Aralık 2026) | Kullanıcı |
| 18 | 🟡 | **Baklava çeşit adları ve 500 g fiyatları.** Baklava kategori sayfası bunsuz yayınlanmaz | İşletme |
| 19 | 🟡 | Gerçek fotoğraflar: ürün başına bir kare + yatay cephe, D2'nin orijinal çözünürlüğü (`tasarim-yonu.md` §9) | İşletme |
| 20 | 🟢 | Adres yazımı: sokak levhasında "1. Karadut Sokağı" görünüyor, raporda "Karadut Sokağı No:14". Google profiliyle aynı yazım teyit edilmeli | İşletme |
| 21 | ✅ | **Çözüldü:** "Gaziantepli" marka alt başlığında ve rozette kullanılır. Resmî ad "Çavuşoğulları Pastahanesi" kalır | Kullanıcı |

## 4. Teslim edilecek varlıklar (görsel / video)

| Varlık | Teknik şart |
|---|---|
| Ürün fotoğrafları | Her ürün için 1 adet, aynı oran (4:5 veya 1:1), en az 1600 px uzun kenar, mümkünse aynı ışık/zemin. JPG/PNG/HEIC kabul |
| Dış cephe | Gündüz + akşam (tabela yanık) en az 1'er kare, yatay, en az 2400 px |
| İç mekân | Vitrin, tezgâh, oturma alanı, yatay en az 2400 px |
| Video | 15–30 sn, yatay 1080p, sessiz kullanılabilir, çekimi sabit. Mobil için sıkıştırılmış sürüm üretilecek |
| Logo | Vektör (SVG/AI/PDF) tercih, yoksa yüksek çözünürlüklü PNG |
| Haklar | Fotoğrafları işletme çekmişse sorun yok, başkası çektiyse yazılı izin. Görünen kişilerin rızası |

Dosyaları gönderirken adlandırma: `urun-soguk-baklava.jpg`, `dis-cephe-gunduz.jpg`. Çok sayıda ürün için tek tablo (ad, kategori, fiyat) yeterli.

## 5. Yol haritası (efor: S küçük, M orta, L büyük)

| Faz | İçerik | Efor | Bağımlılık |
|---|---|---|---|
| 0 | KDV teyidi (#16), çeşit adları/alerjenler (#2) ve görsel teslimi | S | İşletme |
| 1 | Proje kurulumu, tokenlar, fontlar, `CLAUDE.md` | S | Faz 0 |
| 2 | Veri katmanı: JSON'lar, fiyat ve WhatsApp fonksiyonları + testler | M | #16 |
| 3 | Tasarım sistemi + temel bileşenler + ikon seti | M | Görseller |
| 4 | Sayfa iskeleti: header, footer, rotalar, prerender | M | Faz 3 |
| 5 | Ana sayfa bölümleri (hero, kategori, ruh, yorum şeridi, konum) | L | Faz 3–4 |
| 6 | Katalog: kategori sayfaları, kart, gramaj seçici, modal | L | Faz 2–4 |
| 7 | Sepet + WhatsApp akışı | M | Faz 2, 6 |
| 8 | SEO/GEO: etiketler, JSON-LD, sitemap, SSS | M | Faz 4–6 |
| 9 | Yasal sayfalar + güvenlik başlıkları | M | #10 |
| 10 | QA: performans, erişilebilirlik, gerçek telefon testi | M | Hepsi |
| 11 | Yayın: alan adı, SSL, Search Console, GBP, Bing | S | #11 |

Her faz `insa.md` içinde kabul kriteriyle tanımlıdır.

## 6. Riskler

| Risk | Önlem |
|---|---|
| Fiyatlar eskir, site yanlış fiyat gösterir | Tek `products.json`, "Son güncelleme" tarihi, işletmeye 3 satırlık güncelleme rehberi |
| Yorum kullanımı hukuki/etik sorun çıkarır | A2 kuralları, şüphede yalnızca puan + bağlantı |
| Ağır görsel/animasyon hızı düşürür | Hız bütçesi, V1'de ağır efekt yok |
| Eksik ürün verisi inşayı yavaşlatır | Ürün tablosunu Faz 2'den önce al, bekleyen ürünler `available: false` |
| Numara henüz WhatsApp Business değil | Yayından önce Business'a geçiş. O zamana kadar akış aynı numarayla test edilir |
| Yapay zekâ üretimi görseller yayında kalır, gerçek ürünü yansıtmaz | `products.json`'da `image.temporary: true`, varken sitede "temsilidir" notu çıkar. Yer tutucu kalmamalı veya onaylı "temsilidir" notu olmalı |

## 7. Tamamlanma ölçütü (Definition of Done)

- [ ] Mobil Lighthouse: Performans, Erişilebilirlik, En İyi Uygulamalar, SEO ≥ 90
- [ ] axe taramasında kritik/ciddi sorun yok
- [ ] Sepet → WhatsApp mesajı gerçek bir telefonda doğru açılıyor, Türkçe karakter ve satır sonları bozulmuyor
- [ ] Sayfa kaynağında içerik görünüyor (prerender)
- [ ] `security.md` §9 kapısı geçildi
- [ ] Tüm bilgiler `business.json` ile PDF'e uyuyor (adres, telefon, saat, puan)
- [ ] Yapay zekâ üretimi yer tutucu görsel/video kalmadı (`products.json`'da `temporary` yok) ya da işletme onaylı "görseller temsilidir" notu eklendi
- [ ] Hareket azaltma açıkken site eksiksiz çalışıyor (`tasarim-yonu.md` §5.4)
- [ ] İşletme son hali onayladı
