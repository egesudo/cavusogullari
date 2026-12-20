// Servis çalışanı: ana ekrandan açılan site internetsiz de çalışır. scripts/prerender.mjs listeyi doldurup dist/sw.js olarak yazar.
// Sayfalar önce ağdan alınır, yani fiyatlar hep günceldir. Kayıtlı kopya yalnızca ağ yoksa veya 4 saniyede yanıt gelmezse kullanılır.
/* global __SURUM__, __SAYFALAR__, __DOSYALAR__ */
const SITE = `site-${__SURUM__}`
const IMAGES = 'gorseller'
const MAX_IMAGES = 80

self.addEventListener('install', (e) => {
  const fresh = __SAYFALAR__.map((url) => new Request(url, { cache: 'no-cache' }))
  e.waitUntil(caches.open(SITE).then((c) => c.addAll([...fresh, ...__DOSYALAR__])).then(() => self.skipWaiting()))
})

self.addEventListener('activate', (e) => {
  const old = (names) => names.filter((n) => n !== SITE && n !== IMAGES)
  e.waitUntil(
    caches.keys()
      .then((names) => Promise.all(old(names).map((n) => caches.delete(n))))
      // Tarayıcı sayfayı, servis çalışanı uyanırken istemeye başlar: geçişe gecikme eklenmez
      .then(() => self.registration.navigationPreload?.enable())
      .then(() => self.clients.claim()),
  )
})

async function page({ request, preloadResponse }) {
  const cache = await caches.open(SITE)
  const saved = await cache.match(request, { ignoreSearch: true })
  const network = Promise.resolve(preloadResponse).then((early) => early ?? fetch(request))
  if (!saved) return network.catch(() => Response.redirect('/'))
  const slow = new Promise((resolve) => setTimeout(resolve, 4000, saved))
  return Promise.race([network.catch(() => saved), slow])
}

async function image(request, e) {
  const cache = await caches.open(IMAGES)
  const saved = await cache.match(request)
  const network = fetch(request).then(async (response) => {
    if (response.status === 200) {
      await cache.put(request, response.clone())
      const keys = await cache.keys()
      await Promise.all(keys.slice(0, Math.max(0, keys.length - MAX_IMAGES)).map((k) => cache.delete(k)))
    }
    return response
  })
  if (!saved) return network
  e.waitUntil(network.catch(() => {}))
  return saved
}

self.addEventListener('fetch', (e) => {
  const { request } = e
  const { origin, pathname } = new URL(request.url)
  if (request.method !== 'GET' || origin !== location.origin) return
  if (request.mode === 'navigate') e.respondWith(page(e))
  else if (/^\/(assets\/|fonts\/|acilis\.js)/.test(pathname)) e.respondWith(caches.match(request).then((saved) => saved ?? fetch(request)))
  else if (pathname.startsWith('/images/')) e.respondWith(image(request, e))
  // Video ve diğerleri olağan yoldan gider
})
