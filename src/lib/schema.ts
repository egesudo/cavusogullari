import { business, groupsOf, known, pricesUpdatedAt, productsIn } from '../data'
import type { Product } from '../data/types'
import { faq } from './faq'
import { mapsUrl } from './maps'
import { optionsOf } from './pricing'

type Node = Record<string, unknown>

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

/** İşletme kimliği (seo-geo.md §3). AggregateRating ve Review bilerek yok. */
export function bakery(base: string): Node {
  const { address: a, hours } = business
  const sameAs = [mapsUrl, known(business.instagramUrl)].filter(Boolean)
  return {
    '@type': business.schemaType,
    '@id': `${base}/#bakery`,
    name: business.name,
    url: `${base}/`,
    foundingDate: String(business.founded),
    telephone: business.phone,
    image: [`${base}/og/ana.jpg`],
    logo: `${base}/icon-512.png`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: a.street,
      postalCode: a.postalCode,
      addressLocality: a.district,
      addressRegion: a.city,
      addressCountry: a.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: business.maps.lat, longitude: business.maps.lng },
    hasMap: mapsUrl,
    openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: DAYS, opens: hours.opens, closes: hours.closes }],
    hasMenu: `${base}/lezzetlerimiz`,
    sameAs,
  }
}

export const website = (base: string): Node => ({
  '@type': 'WebSite',
  '@id': `${base}/#website`,
  url: `${base}/`,
  name: business.name,
  inLanguage: 'tr',
  publisher: { '@id': `${base}/#bakery` },
})

export const faqPage = (): Node => ({
  '@type': 'FAQPage',
  mainEntity: faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
})

export const breadcrumb = (base: string, trail: { path: string; name: string }[]): Node => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map(({ path, name }, i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${base}${path}` })),
})

const menuItem = (p: Product): Node => ({
  '@type': 'MenuItem',
  name: p.name,
  ...(p.short && { description: p.short }),
  offers: optionsOf(p.pricing).map(({ label, price }) => ({ '@type': 'Offer', name: label, price, priceCurrency: 'TRY' })),
})

/** Fiyatlar products.json'dan üretilir, sayfadakiyle her zaman aynıdır. Tükenen ürün yazılmaz. */
export const menu = (base: string, path: string, name: string, slugs: string[]): Node => ({
  '@type': 'Menu',
  '@id': `${base}${path}#menu`,
  name,
  url: `${base}${path}`,
  inLanguage: 'tr',
  dateModified: pricesUpdatedAt,
  hasMenuSection: groupsOf(slugs.flatMap(productsIn).filter((p) => p.available)).map(([group, items]) => ({
    '@type': 'MenuSection',
    name: group,
    hasMenuItem: items.map(menuItem),
  })),
})
