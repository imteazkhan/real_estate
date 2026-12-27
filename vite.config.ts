import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@': '/src' },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return
          if (/recharts|d3-|victory-vendor/.test(id)) return 'charts'
          if (/framer-motion/.test(id)) return 'motion'
          if (/node_modules\/gsap/.test(id)) return 'scroll-animations'
          if (/node_modules\/(react|react-dom|scheduler)/.test(id)) return 'react-vendor'
        },
      },
    },
  },
})
