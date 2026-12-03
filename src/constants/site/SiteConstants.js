/**
 * The site's one canonical origin. Canonical links, `og:url`, share images and
 * structured data need absolute URLs on a single host, or the www and bare
 * domain versions compete in search.
 */
const SITE_URL = 'https://www.deluxfitbyangie.com'

/** The 1200x630 share card served for any route that does not name its own. */
export const SITE_SHARE_IMAGE = `${SITE_URL}/og.png`

/** Resolves a site-relative path to its absolute URL on the canonical origin. */
export function absoluteUrl(path) {
  if (!path) return SITE_URL
  if (path.startsWith('http://') || path.startsWith('https://')) return path
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}
