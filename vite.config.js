import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serves this app from a /orphanage-donor-tracker/ subpath;
  // Vercel and local dev serve it from the domain root.
  base: process.env.GH_PAGES ? '/orphanage-donor-tracker/' : '/',
  plugins: [react(), tailwindcss()],
})
