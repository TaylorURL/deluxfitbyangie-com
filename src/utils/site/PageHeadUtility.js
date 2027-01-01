import { normalizePath } from '../routes/RouteUtility'
import { absoluteUrl } from './SiteUtility'

function breadcrumbFor(routeMeta, canonical, homeName) {
  if (!routeMeta?.breadcrumb || canonical === absoluteUrl('/')) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: homeName, item: absoluteUrl('/') },
      { '@type': 'ListItem', position: 2, name: routeMeta.breadcrumb, item: canonical },
    ],
  }
}

// What a page's head says about it. The build writes this into the page's file and the app
// rewrites it on a route change, so both read it from here.
export function pageHead(content, pathname, { isStandalone = false } = {}) {
  const normalized = normalizePath(pathname)
  const routeMeta = content.routes[normalized]
  const { title, description } =
    routeMeta ?? (isStandalone ? content.meta : content.routes.notFound)
  const canonical = absoluteUrl(normalized)
  return {
    title,
    description,
    canonical,
    // Only the public pages belong in search; the signed-in pages and unknown addresses do not.
    robots: routeMeta ? 'index, follow, max-image-preview:large' : 'noindex',
    breadcrumb: breadcrumbFor(routeMeta, canonical, content.nav[0].label),
  }
}
