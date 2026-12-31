import { SITE_URL } from '../../constants/site/SiteConstants'

/** Resolves a site-relative path to its absolute URL on the canonical origin. */
export function absoluteUrl(path) {
  if (!path) return SITE_URL
  if (path.startsWith('http://') || path.startsWith('https://')) return path
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}
