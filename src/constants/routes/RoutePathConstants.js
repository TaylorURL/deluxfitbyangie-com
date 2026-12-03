/*
 * The public paths. `RouteConstants.js` gives each one a page, and
 * `vite.config.js` writes `sitemap.xml` from this list. Keep React out of this
 * file so the Vite config can import it. `priority` is a hint for crawlers about
 * pages within this site only.
 */
export const ROUTE_PATHS = [
  { path: '/', priority: 1.0, changefreq: 'weekly' },
  { path: '/about', priority: 0.8, changefreq: 'monthly' },
  { path: '/membership', priority: 0.9, changefreq: 'monthly' },
  { path: '/online-coaching', priority: 0.9, changefreq: 'monthly' },
  { path: '/single-session', priority: 0.8, changefreq: 'monthly' },
  { path: '/training', priority: 0.8, changefreq: 'monthly' },
  { path: '/testimonials', priority: 0.6, changefreq: 'weekly' },
  { path: '/contact', priority: 0.6, changefreq: 'yearly' },
  { path: '/privacy', priority: 0.3, changefreq: 'yearly' },
  { path: '/terms', priority: 0.3, changefreq: 'yearly' },
]
