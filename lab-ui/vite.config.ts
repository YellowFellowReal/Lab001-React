import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/
// Here I manually set the development server port to 3000
export default defineConfig({
  plugins: [react()],
  envDir: 'env',
  server: {
    port: 3000, 
  },
  test: {
    environment: 'jsdom',
  },
})