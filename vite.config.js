import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const routes = ['/', '/classes', '/about', '/pricing', '/contact']

// Absolute site URL for sitemap, robots and structured data.
// Set VITE_SITE_URL, otherwise Vercel's production domain is used when available.
function siteUrl() {
  const raw = process.env.VITE_SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || ''
  if (!raw) return ''
  return (raw.startsWith('http') ? raw : `https://${raw}`).replace(/\/$/, '')
}

function seoFiles() {
  const site = siteUrl()
  return {
    name: 'seo-files',
    transformIndexHtml(html) {
      return site
        ? html.replaceAll('__SITE_URL__', site)
        : html.replace(/\s*"(url|image)": "__SITE_URL__[^"]*",/g, '')
    },
    generateBundle() {
      const robots = `User-agent: *\nAllow: /\n${site ? `\nSitemap: ${site}/sitemap.xml\n` : ''}`
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots })
      if (site) {
        const urls = routes.map((r) => `  <url><loc>${site}${r === '/' ? '' : r}</loc></url>`).join('\n')
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
        this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: xml })
      }
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), seoFiles()],
})
