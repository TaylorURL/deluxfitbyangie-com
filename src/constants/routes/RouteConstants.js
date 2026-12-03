/*
 * The public site map. Vercel rewrites every URL to `index.html`, so the client
 * picks the page off the path. `matchRoute` compares normalized paths for exact
 * equality — there is no pattern or prefix matching here, so entry order does
 * not affect which route wins.
 *
 * Anything that renders its own root-level shell instead of SiteShell lives in
 * `App.jsx` under STANDALONE_ROUTES, not here.
 *
 * The paths come from `./paths.js`, which the build also reads to write
 * `sitemap.xml`. A route mounted here is therefore published, and one that is
 * not mounted is not — which is the point of taking the list from the router
 * rather than from the file tree.
 */

import HomeView from '../../views/home/HomeView'
import { lazyChunk } from '../../services/routes/ChunkService'
import { ROUTE_PATHS } from './RoutePathConstants'

/*
 * Each page is its own chunk. A visitor reading the membership page has no use
 * for the contact form's validation or the testimonials gallery, and one
 * bundle holding them all makes the first page wait for every other one.
 *
 * The home page is the exception and rides with the bundle. It is where most
 * visits begin, and a chunk of its own is a second round trip between the app
 * arriving and the first screen being drawn.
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
 * Which shape the route's hero is, so the placeholder standing in for the chunk
 * can be drawn in it. A hero with a price tile beside it bottom-aligns its text
 * column to that tile, which puts the headline a few hundred pixels lower than
 * a hero that runs full width — and a placeholder that ignores the difference
 * moves the headline the moment the chunk lands.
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
