import businessJson from './business.json'
import productsJson from './products.json'
import reviewsJson from './reviews.json'
import type { Product, Review } from './types'

export const business = businessJson
export const reviews: Review[] = reviewsJson
// JSON'daki metinler TS'te `string` olur; gerçek değerleri data.test.ts denetler.
export const products = productsJson.products as Product[]
export const pricesUpdatedAt = productsJson.updatedAt
