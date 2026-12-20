import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import type { Plugin } from 'vite'
import { defineConfig } from 'vitest/config'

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

export default defineConfig(({ isPreview }) => ({
  appType: isPreview ? 'mpa' : 'spa',
  plugins: [react(), tailwindcss(), preview404],
  test: { include: ['src/**/*.test.ts'], css: true },
}))
