import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'prompt',
      injectRegister: 'auto',
      devOptions: { enabled: false },
      manifest: {
        name: 'Seamless',
        short_name: 'Seamless',
        description: 'Seamless carousel and collage editor',
        display: 'standalone',
        start_url: '/',
        background_color: '#f4f4f6',
        theme_color: '#6c5ce7',
        icons: [
          { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
        ],
      },
      workbox: {
        globPatterns: ['**/*'],
        maximumFileSizeToCacheInBytes: 12 * 1024 * 1024,
        navigateFallback: '/index.html',
      },
    }),
  ],
  server: { port: 5198, strictPort: true },
  preview: { port: 5199, strictPort: true },
})
