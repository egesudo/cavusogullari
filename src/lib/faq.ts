import { business } from '../data'
import faqJson from '../data/faq.json'
import { allergenNote } from './allergens'
import { addressLine } from './maps'
import { hoursText } from './open-status'

// Adres, saat ve telefon tek yerden (business.json) gelsin diye cevaplarda {…} olarak durur.
const values: Record<string, string> = {
  name: business.name,
  address: addressLine,
  hours: hoursText,
  phone: business.phoneDisplay,
  allergens: allergenNote,
}

export const faq = faqJson.map(({ q, a }) => ({
  q,
  a: a.replace(/\{(\w+)\}/g, (_, key: string) => {
    if (!(key in values)) throw new Error(`SSS: bilinmeyen alan {${key}}`)
    return values[key]
  }),
}))
