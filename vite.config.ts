import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  // GitHub Pages serves the site as a project site under the repo name.
  base: '/libre-website/',
  plugins: [react()],
})
