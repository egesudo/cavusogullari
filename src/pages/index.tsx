import type { ReactNode } from 'react'
import { business, pricesUpdatedAt, publishedCategories } from '../data'
import { hoursText } from '../lib/open-status'
import { branches, faqPage, menu } from '../lib/schema'
import About from './About'
import Category from './Category'
import Contact from './Contact'
import Home from './Home'
import Menu from './Menu'
import NotFound from './NotFound'
import OccasionCake from './OccasionCake'
import OrderInfo from './OrderInfo'
import Privacy from './Privacy'

export interface Page {
  path: string
  /** Kısa ad: gezinti izi ve paylaşım görselinin alt metni */
  name: string
  title: string
  description: string
  /** İçeriğin son değiştiği gün (sitemap ve şema) */
  updated: string
  /** public/og/<og>.jpg, yoksa ana.jpg */
  og?: string
  /** Arama motorlarına kapalı */
  noindex?: boolean
  /** Sayfaya özel yapılandırılmış veri */
  schema?: (base: string) => Record<string, unknown>[]
  element: ReactNode
}

/** Sitenin tüm sayfaları. Rotalar, prerender ve sayfa başlıkları buradan üretilir (seo-geo.md §2). */
export const pages: Page[] = [
  {
    path: '/',
    name: 'Ana sayfa',
    updated: pricesUpdatedAt,
    schema: (base) => [faqPage(), ...branches(base)],
    title: `${business.name}, Halkalı Küçükçekmece Pastane`,
    description: `Halkalı Merkez'de yaş pasta, ekler, soğuk baklava ve sütlü tatlılar. ${hoursText} açığız. WhatsApp'tan kolayca sipariş verin.`,
    element: <Home />,
  },
  {
    path: '/lezzetlerimiz',
    name: 'Lezzetlerimiz',
    updated: pricesUpdatedAt,
    schema: (base) => [menu(base, '/lezzetlerimiz', 'Lezzetlerimiz', publishedCategories.map((c) => c.slug))],
    title: 'Lezzetlerimiz ve Fiyatlar, Çavuşoğulları Pastahanesi',
    description: 'Yaş pasta, kuru pasta, sütlü tatlılar, soğuk baklava ve ekler. KDV dahil fiyat listesi ve WhatsApp sipariş.',
    element: <Menu />,
  },
  ...publishedCategories.map((c) => ({
    path: `/lezzetlerimiz/${c.slug}`,
    name: c.name,
    updated: pricesUpdatedAt,
    og: c.slug,
    schema: (base: string) => [menu(base, `/lezzetlerimiz/${c.slug}`, c.name, [c.slug])],
    title: c.title,
    description: c.description,
    element: <Category category={c} />,
  })),
  {
    path: '/ozel-gun-pastasi',
    name: 'Özel gün pastası',
    updated: business.updatedAt,
    og: 'yas-pasta',
    title: 'Doğum Günü ve Özel Gün Pastası, Çavuşoğulları Halkalı',
    description: "Halkalı'da doğum günü, nişan ve düğün pastası. Gününüzü, kişi sayısını ve yazıyı seçin, fiyatı WhatsApp'tan sorun.",
    element: <OccasionCake />,
  },
  {
    path: '/hakkimizda',
    name: 'Hikâyemiz',
    updated: business.updatedAt,
    title: `Hikâyemiz, ${business.name}`,
    description: `${business.founded} yılından bugüne Çavuşoğulları: Gaziantepli bir pastanenin hikâyesi, ustamız ve Halkalı'daki dükkânımızdan kareler.`,
    element: <About />,
  },
  {
    path: '/iletisim',
    name: 'İletişim ve konum',
    updated: business.updatedAt,
    title: `Adres, Telefon ve Saatler, ${business.name}`,
    description: `${business.address.street}, ${business.address.district}. ${hoursText}. Tel: ${business.phoneDisplay}. ${business.branches[0].name} şubesi de bu sayfada.`,
    schema: branches,
    element: <Contact />,
  },
  {
    path: '/siparis-bilgilendirme',
    name: 'Sipariş bilgilendirme',
    updated: business.updatedAt,
    title: `Sipariş Bilgilendirme, ${business.name}`,
    description: 'WhatsApp siparişi, ödeme, pastaneden teslim, iptal, cayma hakkı ve alerjen bilgileri.',
    element: <OrderInfo />,
  },
  {
    path: '/gizlilik',
    name: 'Gizlilik',
    updated: business.updatedAt,
    title: `Gizlilik, ${business.name}`,
    description: 'KVKK aydınlatma metni: WhatsApp siparişi, cihazınızda saklananlar ve haklarınız.',
    element: <Privacy />,
  },
]

export const notFoundPage: Page = {
  path: '/404',
  name: 'Sayfa bulunamadı',
  updated: business.updatedAt,
  noindex: true,
  title: `Sayfa bulunamadı, ${business.name}`,
  description: 'Aradığınız sayfa bulunamadı.',
  element: <NotFound />,
}

/** Üst sayfalar, ana sayfadan başlayarak: /lezzetlerimiz/ekler → [/, /lezzetlerimiz] */
export const trailOf = ({ path }: Page) => pages.filter((p) => p.path === '/' ? path !== '/' : path.startsWith(`${p.path}/`))

export const pageFor = (pathname: string) =>
  pages.find((p) => p.path === (pathname.replace(/\/+$/, '') || '/')) ?? notFoundPage
