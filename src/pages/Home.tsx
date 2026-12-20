// Faz 1 kontrol sayfası: font ve token denemesi. Faz 5'te gerçek ana sayfayla değişir.
const ornek = 'İĞÜŞÖÇ ığüşöç'
const agirliklar = [300, 400, 500, 600, 700, 900]
const renkler = [
  'kakao-900', 'kakao-700', 'karamel-500', 'krema-100', 'vanilya-50',
  'wa-700', 'fistik-700', 'nar-600', 'altin-500', 'altin-300',
]

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-5 py-12">
      <h1 className="text-h1 font-semibold">Çavuşoğulları Pastahanesi</h1>
      <p className="mt-3 text-lg">Site hazırlanıyor. Bu sayfa yalnızca font ve renk kontrolü içindir.</p>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {[
          { ad: 'Fraunces', sinif: 'font-serif' },
          { ad: 'Figtree', sinif: 'font-sans' },
        ].map(({ ad, sinif }) => (
          <section key={ad} className="rounded-2xl bg-krema-100 p-6">
            <h2 className="text-xl font-semibold">{ad}</h2>
            {agirliklar.map((w) => (
              <p key={w} className={`${sinif} mt-3 text-2xl`} style={{ fontWeight: w }}>
                {ornek} ₺ <span className="text-sm">{w}</span>
              </p>
            ))}
          </section>
        ))}
      </div>

      <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-5">
        {renkler.map((r) => (
          <li key={r} className="text-sm">
            <span className="mb-1 block h-16 rounded-xl border border-kakao-700" style={{ background: `var(--${r})` }} />
            {r}
          </li>
        ))}
      </ul>
    </main>
  )
}
