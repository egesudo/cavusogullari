import { business } from '../data'
import type { Page } from '../pages'
import { bakery, breadcrumb, website } from './schema'

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
/** "</script>" ile bloktan çıkılamasın diye < kaçırılır. */
const json = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c')

/**
 * Sayfanın <head> etiketleri (seo-geo.md §2–4). index: yalnızca asıl alan adında true.
 * Geçici adreste (vercel.app) paylaşım etiketleri yazılır ama sayfa arama motorlarına kapalıdır.
 */
export function headTags(page: Page, trail: Page[], base: string | undefined, index: boolean): string {
  const tags = [`<title>${escape(page.title)}</title>`, `<meta name="description" content="${escape(page.description)}" />`]
  const open = index && !page.noindex
  if (!open) tags.push('<meta name="robots" content="noindex" />')
  if (base && !page.noindex) {
    const url = `${base}${page.path}`
    const image = `${base}/og/${page.og ?? 'ana'}.jpg`
    const og: Record<string, string> = {
      'og:type': 'website',
      'og:locale': 'tr_TR',
      'og:site_name': business.name,
      'og:title': page.title,
      'og:description': page.description,
      'og:url': url,
      'og:image': image,
      'og:image:width': '1200',
      'og:image:height': '630',
      'og:image:alt': `${page.name}, ${business.name}`,
    }
    const graph = [
      bakery(base),
      ...(page.path === '/' ? [website(base)] : [breadcrumb(base, [...trail, page])]),
      { '@type': 'WebPage', '@id': `${url}#sayfa`, url, name: page.title, inLanguage: 'tr', dateModified: page.updated, about: { '@id': `${base}/#bakery` } },
      ...(page.schema?.(base) ?? []),
    ]
    if (open) tags.push(`<link rel="canonical" href="${escape(url)}" />`)
    tags.push(
      ...Object.entries(og).map(([k, v]) => `<meta property="${k}" content="${escape(v)}" />`),
      '<meta name="twitter:card" content="summary_large_image" />',
      `<script type="application/ld+json">${json({ '@context': 'https://schema.org', '@graph': graph })}</script>`,
    )
  }
  return tags.join('\n    ')
}

export const sitemap = (pages: Page[], base: string) =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
    .map((p) => `  <url><loc>${escape(base + p.path)}</loc><lastmod>${p.updated}</lastmod></url>`)
    .join('\n')}\n</urlset>\n`

/** Arama ve yapay zekâ botları serbest (seo-geo.md §6). Geçici adreste noindex etiketi korur; görülebilmesi için tarama kapatılmaz. */
export const robots = (base: string | undefined, index: boolean) => `User-agent: *\nAllow: /\n${base && index ? `\nSitemap: ${base}/sitemap.xml\n` : ''}`
