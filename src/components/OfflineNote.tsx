import { useSyncExternalStore } from 'react'
import Container from './Container'
import Icon from './Icon'

const watch = (changed: () => void) => {
  addEventListener('online', changed)
  addEventListener('offline', changed)
  return () => {
    removeEventListener('online', changed)
    removeEventListener('offline', changed)
  }
}

/** Uygulama internetsiz de açılır (scripts/sw.js). O sırada görünen fiyat eski olabilir, açıkça söylenir. */
export default function OfflineNote() {
  const online = useSyncExternalStore(watch, () => navigator.onLine, () => true)
  return (
    <output className="block">
      {!online && (
        <Container className="flex items-center gap-3 py-3 font-semibold">
          <Icon name="cevrimdisi" className="size-5" />
          <span>İnternet bağlantınız yok. Fiyatlar son ziyaretinizden kalmış olabilir, sipariş için bağlanın.</span>
        </Container>
      )}
    </output>
  )
}
