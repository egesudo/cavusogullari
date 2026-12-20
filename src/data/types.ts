export type Category = 'yas-pasta' | 'kuru-pasta' | 'sutlu-tatlilar' | 'tatlilar-ekler' | 'baklava'
export type Allergen = 'sut' | 'gluten' | 'yumurta' | 'findik' | 'fistik' | 'susam'

export type Pricing =
  | { type: 'gram'; refGrams: number; refPrice: number; grams: number[] }
  | { type: 'adet'; price: number }
  | { type: 'boy'; sizes: { label: string; serves: string; price: number }[] }

export interface Product {
  id: string
  slug: string
  category: Category
  /** Kategori içindeki alt başlık ve fiyat listesindeki satır, örn. "Ekler" */
  group: string
  name: string
  /** İşletmenin kısa tanımı. Henüz yoksa boş bırakılır. */
  short: string
  description: string
  /** src: media.json içindeki ad. Listede yoksa Picture yer tutucu gösterir. */
  /** temporary: yapay zekâ üretimi ya da geçici kare. Biri bile varsa sitede "temsilidir" notu çıkar. */
  image: { src: string; alt: string; temporary?: boolean }
  featured?: boolean
  available: boolean
  allergens: Allergen[]
  /** İşletme onaylamadıysa false: kartta ikon yerine genel uyarı gösterilir. */
  allergensVerified: boolean
  pricing: Pricing
  leadTimeHours?: number
}

export interface Review {
  id: string
  author: string
  rating: number
  text: string
  badge?: string
}

export interface CategoryInfo {
  slug: Category
  name: string
  image: string
  imageAlt: string
  teaser: string
  intro: string
  title: string
  description: string
}
