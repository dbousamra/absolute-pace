import { copyFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages serves 404.html for unknown paths; copying the SPA entry there
// lets deep links like /absolute-pace/pace-427 resolve client-side.
function spaFallback(): Plugin {
  return {
    name: 'spa-404-fallback',
    apply: 'build',
    async closeBundle() {
      const dist = resolve(import.meta.dirname, 'dist')
      await copyFile(resolve(dist, 'index.html'), resolve(dist, '404.html'))
    },
  }
}

// https://vite.dev/config/
// `base` MUST match the path the site is served from.
// Assumes GitHub Pages project hosting at
// https://<user>.github.io/absolute-pace/ , so base is '/absolute-pace/'.
// When a custom domain is live at the root, switch this to '/' and add a
// `public/CNAME` file containing the domain.
export default defineConfig({
  base: '/absolute-pace/',
  plugins: [react(), spaFallback()],
})
