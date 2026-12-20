// Açılış ekranını gösterme kararı (src/components/Splash.tsx). <head> içinde, sayfa çizilmeden önce çalışır:
// ekran sonradan belirip içeriği kesmez. Bu dosya yüklenmezse site doğrudan açılır.
;(() => {
  const root = document.documentElement
  try {
    if (location.pathname !== '/' || sessionStorage.getItem('acilis') || localStorage.getItem('hareket') === 'kapali') return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData) return
    sessionStorage.setItem('acilis', 'goruldu')
  } catch {
    return // Depolama kapalıysa her sayfa açılışında tekrarlamasın diye hiç gösterilmez
  }
  new Image().src = '/images/logo-480.webp'
  root.dataset.acilis = 'acik'

  // Dokunan, kaydıran veya tuşa basan beklemez
  const skips = ['pointerdown', 'keydown', 'wheel', 'touchmove']
  const skip = () => {
    root.dataset.acilis = 'gec'
  }
  const finish = () => {
    delete root.dataset.acilis
    for (const type of skips) removeEventListener(type, skip)
    document.removeEventListener('animationend', onEnd)
  }
  const onEnd = (e) => {
    if (e.target.className === 'acilis-kenar') finish()
  }
  for (const type of skips) addEventListener(type, skip, { passive: true })
  document.addEventListener('animationend', onEnd)
  setTimeout(finish, 8000)
})()
