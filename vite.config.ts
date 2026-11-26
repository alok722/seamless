import react from '@vitejs/plugin-react'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { defineConfig, type Plugin } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'
import { STICKER_CACHE_PREFIX } from './src/offline/cacheNames.ts'

export const prepareAssets = (): Plugin => ({
  name: 'prepare-assets',
  buildStart() {
    for (const script of ['scripts/prepare-emoji.mjs', 'scripts/prepare-stickers.mjs']) execFileSync(process.execPath, [script], { stdio: 'inherit' })
  },
})

const STICKER_SOURCES = [
  'scripts/prepare-emoji.mjs',
  'scripts/prepare-stickers.mjs',
  'node_modules/emoji-datasource/package.json',
  'node_modules/@twemoji/svg/package.json',
  'node_modules/@lobehub/fluent-emoji-flat/package.json',
  'node_modules/@phosphor-icons/core/package.json',
]

export function stickerCacheName(sources = STICKER_SOURCES): string {
  const hash = createHash('sha256')
  for (const file of sources) hash.update(file).update(readFileSync(new URL(file, import.meta.url)))
  return `${STICKER_CACHE_PREFIX}-${hash.digest('hex').slice(0, 8)}`
}

const STICKER_CACHE = stickerCacheName()

export default defineConfig({
  define: { __STICKER_CACHE__: JSON.stringify(STICKER_CACHE) },
  plugins: [
    react(),
    prepareAssets(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: 'auto',
      devOptions: { enabled: false },
      manifest: {
        name: 'Seamless',
        short_name: 'Seamless',
        description: 'Seamless panorama carousels for Instagram',
        display: 'standalone',
        start_url: '/',
        background_color: '#f7f7f8',
        theme_color: '#111114',
        icons: [
          { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*'],
        globIgnores: ['**/backgrounds/library/*.jpg', '**/samples/themes/**', 'emoji/**', 'stickers/**'],
        maximumFileSizeToCacheInBytes: 12 * 1024 * 1024,
        navigateFallback: '/index.html',
        runtimeCaching: [
          {
            urlPattern: ({ url }) => url.pathname.startsWith('/backgrounds/library/'),
            handler: 'CacheFirst',
            options: { cacheName: 'seamless-backgrounds', expiration: { maxEntries: 80 }, cacheableResponse: { statuses: [200] } },
          },
          {
            urlPattern: ({ url }) => url.pathname.startsWith('/samples/themes/'),
            handler: 'CacheFirst',
            options: { cacheName: 'seamless-theme-samples', expiration: { maxEntries: 300 }, cacheableResponse: { statuses: [200] } },
          },
          {
            urlPattern: ({ url, request }) => (url.pathname.startsWith('/emoji/') || url.pathname.startsWith('/stickers/')) && !request.headers.has('x-seamless-warm'),
            handler: 'CacheFirst',
            options: { cacheName: STICKER_CACHE, cacheableResponse: { statuses: [200] } },
          },
        ],
      },
    }),
  ],
  server: { port: 5198, strictPort: true },
  preview: { port: 5199, strictPort: true },
})
