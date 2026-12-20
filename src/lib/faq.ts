import { business } from '../data'
import faqJson from '../data/faq.json'
import { allergenNote } from './allergens'
import { addressLine, placeOf } from './maps'
import { hoursOf, hoursText } from './open-status'

const [branch] = business.branches

// Adres, saat ve telefon tek yerden (business.json) gelsin diye cevaplarda {…} olarak durur.
const values: Record<string, string> = {
  name: business.name,
  address: addressLine,
  hours: hoursText,
  branch: branch.name,
  branchAddress: placeOf(branch).addressLine,
  branchHours: hoursOf(branch.hours).toLocaleLowerCase('tr'),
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
