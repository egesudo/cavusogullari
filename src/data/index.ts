import businessJson from './business.json'
import categoriesJson from './categories.json'
import occasionsJson from './occasions.json'
import productsJson from './products.json'
import reviewsJson from './reviews.json'
import shotsJson from './shots.json'
import type { CategoryInfo, Product, Review } from './types'

export const business = businessJson
export const reviews: Review[] = reviewsJson
// JSON'daki metinler TS'te `string` olur; gerçek değerleri data.test.ts denetler.
export const products = productsJson.products as Product[]
export const categories = categoriesJson as CategoryInfo[]
export const occasions = occasionsJson
/** Dükkânın kendi fotoğrafı ve videolarından kareler (scripts/video.mjs) */
export const shots: { name: string; title: string; alt: string; instagram?: boolean }[] = shotsJson
export const pricesUpdatedAt = productsJson.updatedAt

export const productsIn = (slug: string) => products.filter((p) => p.category === slug)
/** Yaş pasta boyları, küçükten büyüğe, sonunda daha kalabalık seçeneği */
export const cakeSizes = [
  ...[...new Set(productsIn('yas-pasta').flatMap((p) => (p.pricing.type === 'boy' ? p.pricing.sizes.map((s) => s.label) : [])))].sort((a, b) => parseInt(a) - parseInt(b)),
  occasions.moreGuests,
]
/** Ürünleri alt gruba göre, dosyadaki sırayla toplar. */
export const groupsOf = (list: Product[]) =>
  [...new Set(list.map((p) => p.group))].map((group) => [group, list.filter((p) => p.group === group)] as const)
/** Fiyatlı ürünü olmayan kategorinin (şimdilik Baklava) sayfası yayınlanmaz. */
export const publishedCategories = categories.filter((c) => productsIn(c.slug).length > 0)

/** İşletmeden henüz gelmemiş ("TODO") bilgi sitede görünmez. */
export const known = (value: string) => (value === 'TODO' ? undefined : value)
/** "https://alanadi.com" (sonunda / yok). Alan adı alınana kadar undefined. */
export const siteUrl = known(business.siteUrl)
/** Geçici görsel varken sitede gösterilen not */
export const photoNote = products.some((p) => p.image.temporary) ? 'Ürün görselleri temsilidir.' : undefined
