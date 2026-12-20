import { pricesUpdatedAt } from '../data'
import type { Product } from '../data/types'
import { formatMonth } from '../lib/format'
import { formatGrams, formatPrice, priceFor } from '../lib/pricing'

const optionsOf = ({ pricing }: Product) => {
  switch (pricing.type) {
    case 'gram':
      return pricing.grams.map((grams) => ({ label: formatGrams(grams), price: priceFor(pricing, { grams, qty: 1 }) }))
    case 'boy':
      return pricing.sizes.map((s) => ({ label: s.label, price: s.price }))
    case 'adet':
      return [{ label: '1 adet', price: pricing.price }]
  }
}

/** Gerçek HTML tablosu: ekran okuyucu ve arama araçları fiyatı doğru okur. */
export default function PriceTable({ products }: { products: Product[] }) {
  return (
    <table className="w-full border-collapse text-left">
      <caption className="mb-3 text-left text-sm">
        Fiyatlar KDV dahildir. Son güncelleme: {formatMonth(pricesUpdatedAt)}
      </caption>
      <thead>
        <tr className="border-b-2 border-kakao-700">
          <th scope="col" className="py-3 pr-4">Ürün</th>
          <th scope="col" className="py-3 pr-4">Seçenek</th>
          <th scope="col" className="py-3 text-right">Fiyat</th>
        </tr>
      </thead>
      {products.map((p) => {
        const options = optionsOf(p)
        return (
          <tbody key={p.id}>
            {options.map((o, i) => (
              <tr key={o.label} className="border-b border-altin-500">
                {i === 0 && (
                  <th scope="rowgroup" rowSpan={options.length} className="py-3 pr-4 align-top font-semibold">{p.name}</th>
                )}
                <td className="py-3 pr-4">{o.label}</td>
                <td className="py-3 text-right font-serif text-lg font-semibold whitespace-nowrap text-kakao-700">{formatPrice(o.price)}</td>
              </tr>
            ))}
          </tbody>
        )
      })}
    </table>
  )
}
