# Çavuşoğulları Pastahanesi sitesi
Statik site: Vite + React + TS + Tailwind v4, prerender (scripts/prerender.mjs). Backend yok.
Belgeler: docsMd/ (proje-ozeti: genel bakış; mimari, tasarim-yonu, ui-ux, seo-geo, security, plan, insa). Değişiklikten önce ilgili bölümü oku.
Ham medya: image-video/ (repoya girmez). Siteye yalnızca işlenmiş hali public/ altında konur.

## Kurallar
- Tüm metin Türkçe. Fiyatlar KDV dahil, ₺ formatı tr-TR.
- Veri yalnızca src/data/*.json içinde. Bileşene sabit fiyat/adres/telefon yazma.
- API anahtarı, dış betik, CDN, Google Fonts YASAK. Fontlar self-host.
- dangerouslySetInnerHTML ve eval YASAK.
- WhatsApp bağlantısı yalnızca lib/whatsapp.ts üzerinden üretilir.
- AggregateRating/Review şeması EKLEME.
- Renkler ve boşluklar styles/tokens.css'ten. Kontrast AA altına düşmesin.
- Her görselde width/height ve Türkçe alt metin.
- Küçük, odaklı değişiklik yap. Tüm dosyayı yeniden yazma.

## Notlar
- Görseller `npm run media` ile üretilir (src/data/media.json'u da yazar), `Picture` bileşeniyle basılır. Dosyalar `public/images/v/ad-<özet>-<boy>` adını alır, bir yıl önbellekte kalır: görsele elle yol yazma, hep `Picture` (CSS ve açılışın çağırdığı `logo-480/800.webp` istisna, `FIXED`).
- Küçük ürün kareleri Real-ESRGAN ile büyütülüp `image-video/net/` içinde saklanır (repoda yok, silme). Yeni kare eklenince: `REALESRGAN=<exe yolu> npm run media`.
- Palet logo, tabela ve Instagram'dan gelir (tasarim-yonu.md §4). Kırmızı yalnızca eylem, fiyat, bağlantı; yeşil buton yalnızca WhatsApp.
- Videolarda oynat/duraklat düğmesi YOK (kullanıcı kararı): görününce bir kez oynar, kendiliğinden durur. Klipler 5 sn'yi geçmez.
- Videolar `scripts/video.mjs` ile üretilir (ffmpeg geçici klasöre indirilir, projeye eklenmez). Ham video public/ altına KONMAZ: ses ve dükkân videosunda oturan bir kişi var. Python kurulmadı.
- vite-react-ssg KULLANILMAZ: react-router 6'ya bağlı, o sürümde düzeltmesi olmayan yüksek seviye açık var (GHSA-x8j4-g9rr-8j87).
- Sepet: `src/lib/cart.ts` (zustand + `localStorage` "sepet"). Fiyat, ad, not ve teslim zamanı cihaza YAZILMAZ.
- `image-video/urun/` içindeki fotoğrafın adı ürünün kimliği olmalı (`soguk-baklava.jpg`) ve kısa kenarı en az 600 px olmalı, yoksa `npm run media` atlar. Gerçek fotoğraf gelince `products.json`'da o ürünün `image.temporary` alanını sil.
- Alan adı gelince `business.json` → `siteUrl` ("https://alanadi.com", sonunda / yok). O zamana kadar sayfalar `noindex`, canonical ve sitemap yazılmaz. Denemek için `SITE_URL=https://ornek.com npm run build`.
- Hosting Vercel: ayarlar ve güvenlik başlıkları `vercel.json` içinde. CSP satır içi stile izin vermez, `style={{}}` yazma. Alan adı yokken Vercel adresi (`tempUrl`) yalnızca paylaşım etiketlerinde kullanılır, sayfalar `noindex` kalır.
- Yasal unvan, vergi no, MERSİS `business.json` → `legal`. "TODO" kaldıkça sitede görünmez, dolunca footer ve yasal sayfalarda çıkar.
- Paylaşım görselleri ve simgeler `npm run share` ile üretilir (Chrome gerekir). Kategori görseli veya adı değişince yeniden çalıştır.
- Instagram yerleştirme kodu (embed) KULLANILMAZ, gönderiler girişsiz açılmadığı için bağlantı profile gider. Takipçi sayısı `business.json` → `instagram`, tarihiyle birlikte güncellenir.
- Şubeler `business.json` → `branches`. Online sipariş ve teslim saati denetimi ana pastanenin saatine göredir.
- Bir oturum = bir faz. Faz sırası ve kabul kriterleri: docsMd/insa.md §4.
- Zemin krem, kartlar beyaz (kullanıcı kararı 2026-12-20). Denetim ve önerilen işler: docsMd/denetim.md.
- Yeni hareket eklerken: `prefers-reduced-motion` ve footer anahtarı (`data-hareket='kapali'`) ikisi de denenir, içerik yarı saydam kalmamalı. Efektler yalnızca `src/lib/effects.ts` içinde, Motion'ın küçük çekirdeğiyle (`motion/mini`) yazılır; `motion/react` eklenmez (telefona ~45 KB).
- İkonlar Lucide'dan, yalnızca `components/Icon.tsx` üzerinden (Türkçe adla). Pakette olmayan ekler, baklava, çay bardağı ve Instagram orada elle çizilidir.
- Açılış ekranı: `components/Splash.tsx` + `public/acilis.js` (karar, ilk kareden önce) + `index.css` (süre ve hareket). Ana sayfada, sekme başına bir kez. Denemek için yeni sekme aç.
- Özel gün pastası ve Hikâyemiz sayfalarına işletmeden teyit edilmemiş bilgi (usta adı, aile hikâyesi, hazırlık süresi, fiyat) YAZILMAZ. Teyitli: kuruluş 1985; doğum günü, nişan, düğün pastası yapılıyor.
- Dükkândan kareler: fotoğrafların üstüne ve büyüyen pencereye yazı KONMAZ (kullanıcı kararı), `shots.json` `title` yalnızca ekran okuyucu içindir. Saçılma yerleri `index.css` `.baski:nth-child` içinde, kare eklenince oraya da yer yazılır.
- Renkli pastane çizimleri `components/Treats.tsx` içinde (footer). Süstür, `aria-hidden` kalır, yazının üstüne binmez.
- Site PWA: `scripts/sw.js` derlemede `dist/sw.js` olur. Sayfalar önce ağdan gelir, kayıtlı kopya yalnızca internetsizken. Manifest `npm run share` ile yazılır, elle düzenleme.
- Gövde fontu Instrument Sans, onda `₺` yok (sistem fontuna düşer). Fiyatlar `font-serif` (Fraunces) ile yazılır. `★` ve `→` iki fontta da yok, SVG ikon kullan.
- Serif başlıklar `font-zarif` (500) ile yazılır, `font-semibold` yalnızca gövde fontunda (etiket, buton). Bölüm başlığının üstüne `ust-etiket` konur. `public/fonts/` altına konan her dosya servis çalışanıyla herkese iner: kullanılmayan font koyma. Font değişince `npm run share`.
- Dönen vitrin (Lezzetlerimiz başı): `components/Showcase.tsx`, ürünler `src/data/showcase.json` (çevrede tam 8 ürün, `index.css` halkayı 8'e böler). Zemini kesilmiş görseller `npm run vitrin` (`scripts/vitrin.mjs`) ile `image-video/vitrin/` içine, sonra `npm run media -- vitrin` ile siteye girer. Kırmızı zemin burada kullanıcı kararıdır, üstünde altın yalnızca büyük yazıda.
- `npm run media` bütün görselleri baştan üretir (4-5 dakika). Tek grup için adın başını yaz: `npm run media -- vitrin`.
- Renk, yazı boyu, harf aralığı, gölge ve katman sırası yalnızca `tokens.css` içinde. `tokens.test.ts` başka dosyada ham renk, `text-[…]`, `tracking-[…]` ve 20 üstü `z-` görürse kırılır (Treats.tsx çizim olduğu için muaf). Yeni değer gerekirse önce token ekle.
- Canlı pasta (ana sayfa Özel gün bölümü ve Özel gün pastası formu): `components/CakeArt.tsx`, çizimdir, fotoğraf değil. Gün süsü `occasions.json` → `toppers`, boşken görünen örnek yazı `samples` (ikisi de `occasions` ile aynı sırada, test denetler). Kat sayısı kişi seçeneğinin sırası (en çok 3). Ana sayfadaki seçimler `lib/cake-draft.ts` ile yalnızca bellekte forma geçer, cihaza ve adrese yazılmaz. Kurulum hareketi `effects.ts` `useCakeBuild` + `index.css` "Canlı pasta".
- Bölüm başı (üst etiket + h2 + açıklama) `components/SectionHeading.tsx` ile yazılır, elle `ust-etiket` + h2 dizme.
- Hidrasyon `startTransition` içinde (main.tsx). Yalnızca açılınca gereken parçalar `components/lazy.ts` üzerinden `lazy` + `Suspense` ile gelir ve boşta önceden iner. İlk HTML'de olan bir bileşeni lazy yapma. React `vite.config.ts` ile ayrı dosyadadır.
- WhatsApp açılınca `ThankYou` gösterilir (sepet, özel gün formu). Cevap süresi sözü yazılmaz.
- Ana sayfa telefonda kısa tutulur (denetim.md §14): yeni bölüm eklemeden önce mevcut bir bölüme katmayı düşün.
