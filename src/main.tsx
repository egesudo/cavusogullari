import { StrictMode, startTransition } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { pageFor } from './pages'
import './styles/index.css'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Ana ekrandan açılan site internetsiz de çalışsın (scripts/sw.js). Görsellerle yarışmasın diye sayfa açıldıktan 6 saniye sonra kurulur.
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  addEventListener('load', () => setTimeout(() => void navigator.serviceWorker.register('/sw.js').catch(() => {}), 6000))
}

// Yayında HTML hazır gelir (prerender), geliştirmede kök boştur. Hidrasyon geçiş önceliğinde: React işi küçük
// parçalara böler ve araya dokunuşları alır, telefonda sayfa tek uzun işle donmaz (denetim.md §14).
if (root.firstElementChild) startTransition(() => void hydrateRoot(root, app))
else {
  document.title = pageFor(location.pathname).title
  createRoot(root).render(app)
}
