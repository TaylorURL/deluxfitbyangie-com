/*
 * The public pages. Vercel sends every URL to `index.html`, and `matchRoute`
 * picks the page by exact path, so order doesn't matter. Pages with their own
 * shell live in `App.jsx` under STANDALONE_ROUTES. Paths come from
 * `RoutePathConstants.js`, which the build also uses for `sitemap.xml`.
 */

import HomeView from '../../views/home/HomeView'
import { lazyChunk } from '../../services/routes/ChunkService'
import { ROUTE_PATHS } from './RoutePathConstants'

/*
 * Each page is its own chunk, so the first page doesn't wait for the rest.
 * The home page is the exception: most visits start there, so it ships in the
 * main bundle and skips a second request.
 */
const COMPONENTS = {
  '/': HomeView,
  '/about': lazyChunk(() => import('../../views/company/AboutView')),
  '/membership': lazyChunk(() => import('../../views/programs/MembershipView')),
  '/online-coaching': lazyChunk(() => import('../../views/programs/OnlineCoachingView')),
  '/single-session': lazyChunk(() => import('../../views/programs/SingleSessionView')),
  '/training': lazyChunk(() => import('../../views/programs/LiveTrainingProgramView')),
  '/testimonials': lazyChunk(() => import('../../views/company/TestimonialsView')),
  '/contact': lazyChunk(() => import('../../views/company/ContactView')),
  '/privacy': lazyChunk(() => import('../../views/legal/PrivacyView')),
  '/terms': lazyChunk(() => import('../../views/legal/TermsView')),
}

/*
 * The shape of each route's hero, so the loading placeholder matches it. A hero
 * with a price tile sits its headline lower, and a mismatched placeholder would
 * make the headline jump when the page loads.
 */
const HERO_SHAPE = {
  '/membership': 'aside',
  '/online-coaching': 'aside',
  '/single-session': 'aside',
  '/training': 'aside',
}

const ROUTES = ROUTE_PATHS.map(({ path }) => ({
  path,
  component: COMPONENTS[path],
  hero: HERO_SHAPE[path] ?? 'wide',
}))

export const NOT_FOUND = lazyChunk(() => import('../../views/errors/NotFoundView'))

/**
 * Normalize a pathname by stripping trailing slashes (except root) and
 * lower-casing — so `/About/` and `/about` resolve to the same route.
 */
export function normalizePath(pathname) {
  if (typeof pathname !== 'string' || pathname.length === 0) return '/'
  const trimmed = pathname.replace(/\/+$/, '').toLowerCase()
  return trimmed === '' ? '/' : trimmed
}

export function matchRoute(pathname) {
  const normalized = normalizePath(pathname)
  return ROUTES.find(route => normalizePath(route.path) === normalized) ?? null
}
