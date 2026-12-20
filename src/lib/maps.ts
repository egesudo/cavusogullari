import { business } from '../data'

const { street, postalCode, district, city } = business.address
export const addressLine = `${street}, ${postalCode} ${district}/${city}`

const { cid, placeId } = business.maps
/** Google İşletme Profili. Adla arama yapılmaz: yakında benzer adlı başka işletmeler var. */
export const mapsUrl = `https://www.google.com/maps?cid=${cid}`
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${business.name}, ${addressLine}`)}&destination_place_id=${placeId}`
export const mapsEmbedUrl = `${mapsUrl}&hl=tr&output=embed`
