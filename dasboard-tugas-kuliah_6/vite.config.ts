import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: './',
  devtools: {
    // Remove this `apply` property to enable devtools during build
    apply: 'serve',
  },
  plugins: [react()],
})