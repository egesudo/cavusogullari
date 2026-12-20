import { describe, expect, it } from 'vitest'
import { business, products } from '../data'
import { notFoundPage, pageFor, pages, trailOf } from '../pages'
import { headTags, robots, sitemap } from './head'

const base = 'https://ornek.com'
const head = (path: string) => headTags(pageFor(path), trailOf(pageFor(path)), base, true)
const graph = (path: string) => JSON.parse(head(path).match(/ld\+json">(.*?)<\/script>/)![1])['@graph'] as Record<string, unknown>[]
const node = (path: string, type: string) => graph(path).find((n) => n['@type'] === type)

describe('sayfa etiketleri', () => {
  it('her sayfada kendi adresini gösteren canonical ve paylaşım etiketleri var', () => {
    for (const p of pages) {
      expect(head(p.path)).toContain(`<link rel="canonical" href="${base}${p.path}" />`)
      expect(head(p.path)).toContain('og:image')
      expect(head(p.path)).not.toContain('noindex')
      expect(head(p.path)).not.toContain('TODO')
    }
  })

  it('alan adı yokken ve 404 sayfasında arama motorlarına kapalı', () => {
    const closed = headTags(pageFor('/'), [], undefined, false)
    expect(closed).toContain('noindex')
    expect(closed).not.toMatch(/canonical|og:|ld\+json/)
    expect(headTags(notFoundPage, [], base, true)).toContain('noindex')
  })

  it('geçici adreste paylaşım etiketi var ama arama motorlarına kapalı', () => {
    const temp = headTags(pageFor('/'), [], base, false)
    expect(temp).toContain('noindex')
    expect(temp).toContain('og:image')
    expect(temp).not.toContain('canonical')
    expect(robots(base, false)).not.toContain('Sitemap')
  })

  it('metin HTML ve betik bloğundan kaçamaz', () => {
    const evil = { ...pageFor('/'), title: '"></title><script>x</script>', schema: () => [{ name: '</script><b>' }] }
    const html = headTags(evil, [], base, true)
    expect(html.match(/<script/g)).toHaveLength(1)
    expect(html.match(/<\/script>/g)).toHaveLength(1)
  })
})

describe('yapılandırılmış veri', () => {
  it('işletme bilgisi business.json ile aynı, puan şeması yok', () => {
    expect(node('/', 'Bakery')).toMatchObject({ name: business.name, telephone: business.phone, openingHoursSpecification: [{ opens: '09:00', closes: '00:00' }] })
    for (const p of pages) expect(head(p.path)).not.toMatch(/AggregateRating|"Review"/)
  })

  it('şube ayrı bir işletme kaydıdır, kendi adresi ve saati vardır', () => {
    const [b] = business.branches
    for (const path of ['/', '/iletisim']) {
      expect(graph(path).find((n) => n['@id'] === `${base}/#${b.id}`)).toMatchObject({
        '@type': 'Bakery',
        parentOrganization: { '@id': `${base}/#bakery` },
        address: { streetAddress: b.address.street },
        openingHoursSpecification: [{ opens: '06:00', closes: '23:00' }],
      })
    }
    expect(node('/', 'Bakery')).toMatchObject({ sameAs: expect.arrayContaining([business.instagram.url]) })
  })

  it('SSS ana sayfada, gezinti izi iç sayfalarda', () => {
    expect((node('/', 'FAQPage') as { mainEntity: unknown[] }).mainEntity).toHaveLength(9)
    expect(node('/', 'BreadcrumbList')).toBeUndefined()
    const trail = node('/lezzetlerimiz/yas-pasta', 'BreadcrumbList') as { itemListElement: { item: string }[] }
    expect(trail.itemListElement.map((x) => x.item)).toEqual([`${base}/`, `${base}/lezzetlerimiz`, `${base}/lezzetlerimiz/yas-pasta`])
  })

  it('menüde satıştaki bütün ürünler var', () => {
    const text = JSON.stringify(node('/lezzetlerimiz', 'Menu'))
    for (const p of products.filter((x) => x.available)) expect(text).toContain(`"name":"${p.name}"`)
    expect(text).toContain('"price":1450,"priceCurrency":"TRY"')
  })
})

it('site haritası bütün sayfaları tarihle listeler, robots haritayı gösterir', () => {
  const xml = sitemap(pages, base)
  expect(xml.match(/<url>/g)).toHaveLength(pages.length)
  expect(xml.match(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/g)).toHaveLength(pages.length)
  expect(robots(base, true)).toContain(`Sitemap: ${base}/sitemap.xml`)
  expect(robots(undefined, false)).not.toContain('Sitemap')
})
