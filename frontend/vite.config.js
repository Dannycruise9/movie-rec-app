import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),
   tailwindcss(),],
   server: {
    proxy: {
      // All requests starting with /api will be forwarded to your backend
      '/api': {
        target: 'http://localhost:7000', // Your backend server
        changeOrigin: true, // Recommended for CORS
        secure: false,      // Recommended for development with http
      },
    },
  },
  
})
