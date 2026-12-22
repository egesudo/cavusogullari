import { business } from '../data'

interface Place {
  /** Google profilindeki ad */
  mapsName: string
  address: typeof business.address
  maps: { cid: string; placeId: string }
}

/** Bağlantılar Google İşletme Profili'ne gider. Adla arama yapılmaz: yakında benzer adlı başka işletmeler var. */
export function placeOf({ mapsName, address: a, maps }: Place) {
  const addressLine = `${a.street}, ${a.postalCode} ${a.district}/${a.city}`
  return {
    addressLine,
    mapsUrl: `https://www.google.com/maps?cid=${maps.cid}`,
    /** Google'ın yorum yazma penceresi */
    reviewUrl: `https://search.google.com/local/writereview?placeid=${maps.placeId}`,
    directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${mapsName}, ${addressLine}`)}&destination_place_id=${maps.placeId}`,
  }
}

export const { addressLine, mapsUrl, reviewUrl, directionsUrl } = placeOf({ ...business, mapsName: business.name })
export const mapsEmbedUrl = `${mapsUrl}&hl=tr&output=embed`
