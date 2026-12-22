import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import type { Plugin } from 'vite'
import { defineConfig } from 'vitest/config'
import vercel from './vercel.json' with { type: 'json' }

/** Önizlemede bilinmeyen adres, yayındaki gibi 404.html ve 404 durum kodu döner. */
const preview404: Plugin = {
  name: 'preview-404',
  configurePreviewServer: (server) => () => {
    server.middlewares.use(async (req, res, next) => {
      // Vite bu noktada /iletisim adresini /iletisim.html yapmıştır
      const { pathname } = new URL(req.url ?? '/', 'http://localhost')
      if (pathname.endsWith('.html') && existsSync(`dist${decodeURI(pathname)}`)) return next()
      res.statusCode = 404
      res.setHeader('Content-Type', 'text/html; charset=utf-8')
      res.end(await readFile('dist/404.html'))
    })
  },
}

export default defineConfig(({ isPreview, isSsrBuild }) => ({
  appType: isPreview ? 'mpa' : 'spa',
  // Önizleme, yayındaki güvenlik başlıklarıyla çalışır: CSP hatası burada görünür
  preview: { headers: Object.fromEntries(vercel.headers[0].headers.map(({ key, value }) => [key, value])) },
  plugins: [react(), tailwindcss(), preview404],
  // React ayrı dosyada: site güncellense de değişmez, geri gelen ziyaretçinin önbelleğinde kalır
  build: isSsrBuild ? {} : { rolldownOptions: { output: { codeSplitting: { groups: [{ name: 'react', test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/ }] } } } },
  test: { include: ['{src,scripts}/**/*.test.{ts,tsx,mjs}'], css: true },
}))
