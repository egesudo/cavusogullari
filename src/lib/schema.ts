import { business, groupsOf, pricesUpdatedAt, productsIn } from '../data'
import type { Product } from '../data/types'
import { faq } from './faq'
import { mapsUrl, placeOf } from './maps'
import { optionsOf } from './pricing'

type Node = Record<string, unknown>

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

/** Adres, konum ve saat: merkez ve şubeler için aynı biçim */
const placeNode = ({ address: a, maps, hours }: Pick<typeof business, 'address' | 'maps' | 'hours'>): Node => ({
  address: {
    '@type': 'PostalAddress',
    streetAddress: a.street,
    postalCode: a.postalCode,
    addressLocality: a.district,
    addressRegion: a.city,
    addressCountry: a.country,
  },
  geo: { '@type': 'GeoCoordinates', latitude: maps.lat, longitude: maps.lng },
  openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: DAYS, opens: hours.opens, closes: hours.closes }],
})

/** İşletme kimliği (seo-geo.md §3). AggregateRating ve Review bilerek yok. */
export function bakery(base: string): Node {
  return {
    '@type': business.schemaType,
    '@id': `${base}/#bakery`,
    name: business.name,
    url: `${base}/`,
    foundingDate: String(business.founded),
    telephone: business.phone,
    image: [`${base}/og/ana.jpg`],
    logo: `${base}/icon-512.png`,
    ...placeNode(business),
    hasMap: mapsUrl,
    hasMenu: `${base}/lezzetlerimiz`,
    sameAs: [mapsUrl, business.instagram.url],
  }
}

export const branches = (base: string): Node[] =>
  business.branches.map((b) => ({
    '@type': business.schemaType,
    '@id': `${base}/#${b.id}`,
    name: b.mapsName,
    parentOrganization: { '@id': `${base}/#bakery` },
    url: `${base}/iletisim`,
    telephone: b.phone,
    image: [`${base}/og/ana.jpg`],
    ...placeNode(b),
    hasMap: placeOf(b).mapsUrl,
    sameAs: [placeOf(b).mapsUrl],
  }))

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
