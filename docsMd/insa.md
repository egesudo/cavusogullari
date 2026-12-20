# İnşa Süreci: Adım Adım

**Sürüm:** taslak v1 · **Tarih:** 20 Aralık 2026
Önce `plan.md` §3'teki 🔴 soruları kapat. Sonra faz faz ilerle. Aracın hangisi olduğu fark etmez (AI Studio, Claude Code, Cursor vb.), kurallar aynıdır.

## 1. Token tasarruf kuralları

1. **Bir oturum = bir faz.** Faz bitince commit, sonra yeni oturum.
2. **Md dosyalarını yapıştırma, yola işaret et.** "docs/mimari.md §5'e göre ..." de. Aracın dosyayı kendisi okur.
3. **Kök dizine kısa bir `CLAUDE.md` koy** (aşağıda §2). Her oturumda bağlam sabit ve ucuz olur.
4. **Veri koddan ayrı.** Ürün/fiyat/yorum değişikliği yalnızca JSON'a dokunur, bileşenlere değil.
5. **Tüm dosyayı yeniden yazdırma.** "Şu dosyada şu bileşeni şöyle değiştir" iste, tam dosya çıktısı isteme.
6. **Değişiklik isteğinde dosya yolu + bileşen adı + beklenen sonuç ver.** "Header'ı düzelt" yerine "`components/Header.tsx`: mobilde WhatsApp butonu menüde değil çubukta olsun".
7. **Hata çıktısının yalnızca ilgili 20–30 satırını ver.**
8. **Görsel gelmediyse placeholder** (`/images/placeholder-4x5.webp`) kullan, bekleme.
9. **Her faz sonunda kabul listesini çalıştır** (§4), bitmeyen madde varsa sonraki faza taşıma.
10. **Küçük testler:** fiyat ve WhatsApp fonksiyonlarına birim test. UI için ekran görüntüsü kontrolü yeterli.

## 2. `CLAUDE.md` (kök dizine olduğu gibi kopyala)

```md
# Çavuşoğulları Pastahanesi sitesi
Statik site: Vite + React + TS + Tailwind v4, prerender (vite-react-ssg). Backend yok.
Belgeler: docs/ (mimari, ui-ux, seo-geo, security, plan, insa). Değişiklikten önce ilgili bölümü oku.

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
```

## 3. Başlangıç komutları (Faz 1)

```bash
npm create vite@latest cavusogullari -- --template react-ts
cd cavusogullari
npm i react-router-dom vite-react-ssg zustand
npm i -D tailwindcss @tailwindcss/vite vitest
```

| Satır | Ne yapar |
|---|---|
| `npm create vite@latest ... --template react-ts` | Boş bir Vite + React + TypeScript projesi oluşturur |
| `cd cavusogullari` | Proje klasörüne girer |
| `react-router-dom` | Sayfalar arası yönlendirme (çok sayfalı yapı) |
| `vite-react-ssg` | Build sırasında her sayfayı HTML olarak önceden üretir (SEO/GEO için) |
| `zustand` | Sepet durumu için küçük state yönetimi |
| `tailwindcss`, `@tailwindcss/vite` | Yardımcı sınıflarla stil. Vite eklentisi olarak çalışır |
| `vitest` | Fiyat ve WhatsApp fonksiyonlarının birim testleri |

## 4. Fazlar, çıktılar ve kabul kriterleri

### Faz 1: Kurulum
- **Girdi:** `mimari.md` §2, §4 · **Çıktı:** çalışan boş proje, `CLAUDE.md`, `tokens.css`, self-host fontlar, `docs/` klasörü
- **Kabul:** `npm run dev` açılıyor, `İĞÜŞÖÇ ığüşöç` doğru görünüyor
- **Prompt:** *"docs/mimari.md §2 ve §4'e göre proje iskeletini kur. docs/ui-ux.md §3–4'teki tokenları tokens.css'e yaz, Fraunces ve Figtree'yi self-host et."*

### Faz 2: Veri katmanı
- **Girdi:** `mimari.md` §5, §6 · **Çıktı:** `business.json`, `reviews.json`, örnek `products.json`, `pricing.ts`, `whatsapp.ts`, testler
- **Kabul:** `vitest` geçiyor. Kuru pasta 500 g = 750 ₺ ve 1 kg = 1.500 ₺, yaş pasta 7–8 kişilik = 1.800 ₺, geçersiz boy hata fırlatıyor, Türkçe karakterli mesaj doğru kodlanıyor
- **Prompt:** *"docs/mimari.md §5–6'daki tiplerle veri katmanını kur ve pricing/whatsapp için testleri yaz."*

### Faz 3: Tasarım sistemi
- **Girdi:** `ui-ux.md` §3–4, §9 + `tasarim-yonu.md` §4, §5.1, §8 · **Çıktı:** Button, Card, Container, Chip, Icon seti, dilim deseni, rozet SVG, hareket tokenları, işlenmiş görsel/video (ses silinmiş, P1 26 kareye kesilmiş)
- **Kabul:** tüm butonlar 44 px, odak halkası görünür, kontrast tablosuna uygun

### Faz 4: İskelet
- **Girdi:** `mimari.md` §3 · **Çıktı:** Header, Footer, rotalar, prerender, 404
- **Kabul:** `npm run build` sonrası her sayfanın HTML'inde içerik görünüyor (View Source)

### Faz 5: Ana sayfa
- **Girdi:** `ui-ux.md` §5–6 + `tasarim-yonu.md` §5–6 · **Çıktı:** hero, kategori kartları, öne çıkanlar, pastane ruhu, yorum şeridi, nasıl sipariş, konum (harita kapağı), SSS
- **Kabul:** yorum şeridi duraklatılabiliyor ve `prefers-reduced-motion`'da duruyor, harita tıklanmadan yüklenmiyor

### Faz 6: Katalog
- **Girdi:** `ui-ux.md` §7 · **Çıktı:** 4 kategori sayfası, ürün kartı, gramaj/boy/adet seçici, ürün modalı
- **Kabul:** seçim değişince fiyat anında güncelleniyor, tükenen ürün "WhatsApp'tan sor" gösteriyor

### Faz 7: Sepet ve WhatsApp
- **Girdi:** `ui-ux.md` §8, `mimari.md` §6 · **Çıktı:** sepet paneli, mobil alt çubuk, mesaj üretimi, "Mesajı kopyala"
- **Kabul:** gerçek bir telefonda mesaj doğru doluyor, sınırlar (20 kalem, 200/60 karakter) çalışıyor

### Faz 8: SEO/GEO
- **Girdi:** `seo-geo.md` · **Çıktı:** sayfa başı title/description, JSON-LD (Bakery, Breadcrumb, FAQ), sitemap, robots, OG görselleri
- **Kabul:** Rich Results Test hatasız, `seo-geo.md` §4 listesi tamam

### Faz 9: Yasal ve güvenlik
- **Girdi:** `security.md` · **Çıktı:** `/gizlilik`, `/siparis-bilgilendirme`, footer yasal bilgileri, `_headers`
- **Kabul:** `security.md` §9 kapısı geçildi

### Faz 10: QA
- Mobil Lighthouse ≥ 90 (4 kategori), axe, klavye ile tam gezinti, iki gerçek telefonda sipariş denemesi, yavaş 4G simülasyonu
- **Kabul:** `plan.md` §7 listesi tamam

### Faz 11: Yayın
- Alan adı + SSL, 301 yönlendirmeleri, Search Console ve Bing doğrulaması, sitemap gönderimi, GBP'ye site bağlantısı (UTM'li), uptime izleme
- **Kabul:** canlı sitede sipariş testi, GBP ve site bilgileri birebir aynı

## 5. İşletmeye bırakılacak bakım rehberi (3 satır)

1. Fiyat/ürün değişince yalnızca `src/data/products.json` güncellenir, "Son güncelleme" tarihi yenilenir.
2. Saat değişirse `business.json` ve Google İşletme Profili **aynı gün** güncellenir.
3. Yeni fotoğraf eklenirken EXIF temizlenir ve `alt` metni yazılır.
