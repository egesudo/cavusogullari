import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App'
export { business, siteUrl } from './data'
import { headTags, robots, sitemap } from './lib/head'
import { notFoundPage, pages, trailOf } from './pages'

const render = (path: string) =>
  renderToString(
    <StrictMode>
      <StaticRouter location={path}>
        <App />
      </StaticRouter>
    </StrictMode>,
  )

/** Derlemede yazılacak sayfalar ve dosyalar. base: "https://alanadi.com"; index: arama motorlarına açık mı */
export const build = (base: string | undefined, index: boolean) => ({
  pages: [...pages, notFoundPage].map((p) => ({ path: p.path, head: headTags(p, trailOf(p), base, index), body: render(p.path) })),
  files: { 'robots.txt': robots(base, index), ...(base && index && { 'sitemap.xml': sitemap(pages, base) }) },
})
