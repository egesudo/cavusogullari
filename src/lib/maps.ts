import { business, known } from '../data'

const { street, postalCode, district, city } = business.address
export const addressLine = `${street}, ${postalCode} ${district}/${city}`

const query = encodeURIComponent(`${business.brand.sign}, ${addressLine}`)
/** İşletmenin paylaşım bağlantısı gelene kadar adres araması açılır. */
export const mapsUrl = known(business.mapsUrl) ?? `https://www.google.com/maps/search/?api=1&query=${query}`
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${query}`
export const mapsEmbedUrl = `https://www.google.com/maps?q=${query}&hl=tr&output=embed`
