import { formatPrice } from '../lib/pricing'

interface Props {
  value: number
  /** Müşteri seçim yaptıysa true: fiyat her değiştiğinde kısa bir hareketle yenilenir. İlk açılışta hareket yoktur. */
  live: boolean
}

/** A7: kartta ve ürün penceresinde büyük fiyat */
export default function Price({ value, live }: Props) {
  return (
    <span key={value} className={`inline-block font-serif text-3xl font-semibold text-kirmizi-600 ${live ? 'fiyat-yeni' : ''}`}>
      {formatPrice(value)}
    </span>
  )
}
