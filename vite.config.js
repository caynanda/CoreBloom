import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'CoreBloom-logo.jpg', 'CoreBloom-logo.png'],
      workbox: {
        runtimeCaching: [
          {
            urlPattern: /\/exercises\/.*\.webp$/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'exercise-animations',
              expiration: { maxEntries: 100, maxAgeSeconds: 60 * 60 * 24 * 30 },
            },
          },
        ],
      },
      manifest: {
        name: 'CoreBloom',
        short_name: 'CoreBloom',
        description: 'Home workouts and simple family meals',
        theme_color: '#DB2777',
        background_color: '#F6F0E7',
        display: 'standalone',
        start_url: '/',
        icons: [
          { src: '/pwa-icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/pwa-icon-512.png', sizes: '512x512', type: 'image/png' },
        ],
      },
    }),
  ],
  test: {
    environment: 'node',
  },
});
