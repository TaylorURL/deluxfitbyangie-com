import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'
import { ROUTE_PATHS } from './src/constants/routes/RoutePathConstants.js'
import { readFileSync } from 'node:fs'

const { version } = JSON.parse(readFileSync('./package.json', 'utf8'))

const SITE_URL = 'https://www.deluxfitbyangie.com'

/**
 * Writes `sitemap.xml` at build time from the route list, so every page the
 * app serves is in the sitemap and nothing else is.
 */
function sitemapPlugin() {
  return {
    name: 'deluxfit-sitemap',
    apply: 'build',
    generateBundle() {
      const lastmod = new Date().toISOString().slice(0, 10)
      const urls = ROUTE_PATHS.map(
        ({ path: route, priority, changefreq }) =>
          `  <url>\n` +
          `    <loc>${SITE_URL}${route === '/' ? '/' : route}</loc>\n` +
          `    <lastmod>${lastmod}</lastmod>\n` +
          `    <changefreq>${changefreq}</changefreq>\n` +
          `    <priority>${priority.toFixed(1)}</priority>\n` +
          `  </url>`
      ).join('\n')

      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source:
          `<?xml version="1.0" encoding="UTF-8"?>\n` +
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
          `${urls}\n` +
          `</urlset>\n`,
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), sitemapPlugin()],
  /* The version the attribution rail prints, read from package.json so there is only one version number. */
  define: {
    __BUILD_VERSION__: JSON.stringify(version),
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
      // The design system is used from source, with no build step of its own.
      '@deluxfit/ds': path.resolve(__dirname, 'packages/deluxfit-design-system/index.js'),
    },
  },
  build: {
    /*
     * The oldest browsers to build for. Without this, Vite targets much older
     * browsers and ships extra code that modern browsers don't need.
     */
    target: ['es2022', 'chrome111', 'edge111', 'firefox111', 'safari16.4'],
    rollupOptions: {
      output: {
        manualChunks: {
          // Each library gets its own chunk, so it stays cached across app deploys.
          react: ['react', 'react-dom'],
          'framer-motion': ['framer-motion'],
          supabase: ['@supabase/supabase-js'],
          // The WebGL backdrops need ogl; its own chunk keeps it cached apart from app
          // code and out of the main bundle.
          ogl: ['ogl'],
        },
      },
    },
  },
})
