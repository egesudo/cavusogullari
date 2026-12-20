import { groupsOf, pricesUpdatedAt } from '../data'
import type { Product } from '../data/types'
import { formatMonth } from '../lib/format'
import { formatPrice, optionsOf } from '../lib/pricing'

/** Grubun seçenekleri. Çeşitlerin fiyatı farklıysa aralık gösterilir. */
const rowsOf = (products: Product[]) => {
  const prices = new Map<string, number[]>()
  for (const o of products.flatMap((p) => optionsOf(p.pricing))) prices.set(o.label, [...(prices.get(o.label) ?? []), o.price])
  return [...prices].map(([label, all]) => ({ label, price: [...new Set([Math.min(...all), Math.max(...all)])].map(formatPrice).join(' – ') }))
}

/** Grup başına fiyat listesi. Gerçek HTML tablosu: ekran okuyucu ve arama araçları fiyatı doğru okur. */
export default function PriceTable({ products }: { products: Product[] }) {
  return (
    <table className="w-full border-collapse text-left">
      <caption className="mb-3 text-left text-sm">
        Fiyatlar KDV dahildir. Son güncelleme: {formatMonth(pricesUpdatedAt)}
      </caption>
      <thead>
        <tr className="border-b-2 border-kirmizi-600">
          <th scope="col" className="py-3 pr-4">Ürün</th>
          <th scope="col" className="py-3 pr-4">Seçenek</th>
          <th scope="col" className="py-3 text-right">Fiyat</th>
        </tr>
      </thead>
      {groupsOf(products).map(([group, items]) => {
        const rows = rowsOf(items)
        return (
          <tbody key={group}>
            {rows.map((r, i) => (
              <tr key={r.label} className="border-b border-mermer-300">
                {i === 0 && (
                  <th scope="rowgroup" rowSpan={rows.length} className="py-3 pr-4 align-top font-semibold">{group}</th>
                )}
                <td className="py-3 pr-4">{r.label}</td>
                <td className="py-3 text-right font-serif text-lg font-semibold whitespace-nowrap text-kirmizi-600">{r.price}</td>
              </tr>
            ))}
          </tbody>
        )
      })}
    </table>
  )
}
