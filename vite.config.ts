import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: '/reschess/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'apple-touch-icon.png', 'pieces/*.svg'],
      manifest: {
        name: 'reschess — English Opening Trainer',
        short_name: 'reschess',
        description:
          'Learn the English Opening with Resch, your personal chess coach. Guided lines, arrows, hints and practice until it sticks.',
        lang: 'en',
        start_url: '/reschess/',
        scope: '/reschess/',
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#08080b',
        theme_color: '#08080b',
        icons: [
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
        cleanupOutdatedCaches: true,
      },
    }),
  ],
})
