import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// Here I manually set the development server port to 3000
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000, 
  },
})