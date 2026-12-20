import type { ReactNode } from 'react'
import { business, publishedCategories } from '../data'
import { hoursText } from '../lib/open-status'
import About from './About'
import Category from './Category'
import Contact from './Contact'
import Home from './Home'
import Menu from './Menu'
import NotFound from './NotFound'
import OrderInfo from './OrderInfo'
import Privacy from './Privacy'

export interface Page {
  path: string
  title: string
  description: string
  element: ReactNode
}

/** Sitenin tüm sayfaları. Rotalar, prerender ve sayfa başlıkları buradan üretilir (seo-geo.md §2). */
export const pages: Page[] = [
  {
    path: '/',
    title: `${business.name}, Halkalı Küçükçekmece Pastane`,
    description: `Halkalı Merkez'de yaş pasta, ekler, soğuk baklava ve sütlü tatlılar. ${hoursText} açığız. WhatsApp'tan kolayca sipariş verin.`,
    element: <Home />,
  },
  {
    path: '/lezzetlerimiz',
    title: 'Lezzetlerimiz ve Fiyatlar, Çavuşoğulları Pastahanesi',
    description: 'Yaş pasta, kuru pasta, sütlü tatlılar, soğuk baklava ve ekler. KDV dahil fiyat listesi ve WhatsApp sipariş.',
    element: <Menu />,
  },
  ...publishedCategories.map((c) => ({
    path: `/lezzetlerimiz/${c.slug}`,
    title: c.title,
    description: c.description,
    element: <Category category={c} />,
  })),
  {
    path: '/hakkimizda',
    title: `Hakkımızda, ${business.name}`,
    description: "Güler yüz, taze ürün ve ikram kültürüyle Halkalı'da hizmet veren pastane.",
    element: <About />,
  },
  {
    path: '/iletisim',
    title: `Adres, Telefon ve Saatler, ${business.name}`,
    description: `${business.address.street}, ${business.address.district}. ${hoursText}. Tel: ${business.phoneDisplay}.`,
    element: <Contact />,
  },
  {
    path: '/siparis-bilgilendirme',
    title: `Sipariş Bilgilendirme, ${business.name}`,
    description: 'WhatsApp siparişi, pastaneden teslim, fiyat ve alerjen bilgileri.',
    element: <OrderInfo />,
  },
  {
    path: '/gizlilik',
    title: `Gizlilik, ${business.name}`,
    description: 'Bu site kişisel veri toplamaz. WhatsApp ve Google Haritalar kullanımı hakkında bilgi.',
    element: <Privacy />,
  },
]

export const notFoundPage: Page = {
  path: '/404',
  title: `Sayfa bulunamadı, ${business.name}`,
  description: 'Aradığınız sayfa bulunamadı.',
  element: <NotFound />,
}

export const pageFor = (pathname: string) =>
  pages.find((p) => p.path === (pathname.replace(/\/+$/, '') || '/')) ?? notFoundPage
