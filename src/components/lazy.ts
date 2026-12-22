import { lazy } from 'react'

// Yalnızca açılınca gereken parçalar ayrı dosyada iner: ilk açılışta telefonun çözeceği JS azalır (denetim.md §14).
const loadCart = () => import('./CartPanel')
const loadDialog = () => import('./ProductDialog')

export const CartPanel = lazy(loadCart)
export const ProductDialog = lazy(loadDialog)

/** Sayfa oturunca boşta önceden indirilir: ilk dokunuşta pencere beklemeden açılır, internetsiz de çalışır. */
export function preloadParts() {
  const run = () => void Promise.all([loadCart(), loadDialog()]).catch(() => {})
  if ('requestIdleCallback' in window) requestIdleCallback(run, { timeout: 4000 })
  else setTimeout(run, 2500)
}
