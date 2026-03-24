import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          'vendor-utils': ['axios', 'js-cookie', 'react-helmet-async'],
          'vendor-charts': ['chart.js', 'react-chartjs-2', 'recharts'],
          'vendor-icons': ['react-icons']
        }
      }
    },
    chunkSizeWarningLimit: 1000
  }
})
