import react from '@vitejs/plugin-react'
import { execFileSync } from 'node:child_process'
import { defineConfig, type Plugin } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'
import { STICKER_CACHE } from './src/offline/cacheNames.ts'

export const prepareAssets = (): Plugin => ({
  name: 'prepare-assets',
  buildStart() {
    for (const script of ['scripts/prepare-emoji.mjs', 'scripts/prepare-stickers.mjs']) execFileSync(process.execPath, [script], { stdio: 'inherit' })
  },
})

export default defineConfig({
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
            urlPattern: ({ url }) => url.pathname.startsWith('/emoji/') || url.pathname.startsWith('/stickers/'),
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
