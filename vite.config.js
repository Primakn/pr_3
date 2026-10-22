import { defineConfig } from 'vite'
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer'

export default defineConfig({
  base: './',
  plugins: [
    ViteImageOptimizer({
      jpeg: { quality: 80 },
      png: { quality: 80 },
      cache: true,
      verbose: true,
    }),
  ],
})
