import { Suspense, useEffect } from 'react'
import SiteShell from './components/layout/SiteShell'
import { lazyChunk } from './services/routes/ChunkService'
import RouteFallback from './components/layout/RouteFallback'
import { matchRoute, NOT_FOUND, normalizePath } from '@/constants/routes/RouteConstants'
import { useLocation } from '@/hooks/routing/useLocation'
import { useContent } from '@/hooks/language/useContent'
import { useLanguage } from '@/hooks/language/useLanguage'
import { absoluteUrl, SITE_SHARE_IMAGE } from './constants/site/SiteConstants'

/**
 * Routes with their own header and footer, drawn without SiteShell. `/admin`
 * matches by prefix, so every `/admin/*` page lands in AdminView, which checks
 * for staff with ProtectedRoute (and the database checks again with RLS).
 */
const STANDALONE_ROUTES = [
  { path: '/portal', component: lazyChunk(() => import('./views/portal/PortalView')) },
  { path: '/admin', component: lazyChunk(() => import('./views/admin/AdminView')) },
  { path: '/login', component: lazyChunk(() => import('./views/auth/LoginView')) },
  { path: '/signup', component: lazyChunk(() => import('./views/auth/SignupView')) },
  { path: '/reset-password', component: lazyChunk(() => import('./views/auth/ResetPasswordView')) },
  {
    path: '/update-password',
    component: lazyChunk(() => import('./views/auth/UpdatePasswordView')),
  },
]

function matchStandalone(pathname) {
  const normalized = normalizePath(pathname)
  return (
    STANDALONE_ROUTES.find(
      route =>
        normalized === normalizePath(route.path) ||
        normalized.startsWith(`${normalizePath(route.path)}/`)
    ) ?? null
  )
}

/**
 * One static `index.html` serves every path, so the title, description,
 * canonical URL and share card are rewritten in JavaScript on each route change.
 */
function upsertMeta(attribute, name, content) {
  const head = document.head
  let tag = head.querySelector(`meta[${attribute}="${name}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attribute, name)
    head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

function upsertLink(rel, href) {
  const head = document.head
  let tag = head.querySelector(`link[rel="${rel}"]`)
  if (!tag) {
    tag = document.createElement('link')
    tag.setAttribute('rel', rel)
    head.appendChild(tag)
  }
  tag.setAttribute('href', href)
}

/** Structured data gets its own script tag, so a route's breadcrumb leaves with the route. */
function upsertJsonLd(id, data) {
  const head = document.head
  let tag = head.querySelector(`script[data-jsonld="${id}"]`)
  if (!data) {
    tag?.remove()
    return
  }
  if (!tag) {
    tag = document.createElement('script')
    tag.type = 'application/ld+json'
    tag.setAttribute('data-jsonld', id)
    head.appendChild(tag)
  }
  tag.textContent = JSON.stringify(data)
}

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

/**
 * Keeps the title, description, canonical link, share card, and breadcrumb
 * structured data in step with the active locale and the current route.
 */
function useDocumentMeta(content, pathname, locale) {
  const normalized = normalizePath(pathname)
  const routeMeta = content.routes?.[normalized]
  const isKnownRoute = Boolean(routeMeta) || Boolean(matchStandalone(pathname))
  const resolved =
    routeMeta ?? (isKnownRoute ? content.meta : content.routes?.notFound) ?? content.meta
  const { title, description } = resolved

  useEffect(() => {
    if (typeof document === 'undefined') return
    const canonical = absoluteUrl(normalized)

    document.title = title

    upsertMeta('name', 'description', description)
    upsertLink('canonical', canonical)

    upsertMeta('property', 'og:type', 'website')
    upsertMeta('property', 'og:site_name', content.brand.fullName)
    upsertMeta('property', 'og:locale', locale === 'es' ? 'es_US' : 'en_US')
    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:url', canonical)
    upsertMeta('property', 'og:image', SITE_SHARE_IMAGE)

    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', title)
    upsertMeta('name', 'twitter:description', description)
    upsertMeta('name', 'twitter:image', SITE_SHARE_IMAGE)

    upsertJsonLd('breadcrumb', breadcrumbFor(routeMeta, canonical, content.nav[0].label))
  }, [title, description, normalized, locale, routeMeta, content])
}

/**
 * Landing on a new pathname starts the page at its hero. A hash is left alone:
 * the Link component scrolls to the anchor itself.
 */
function useScrollToTopOnNavigate(pathname, hash) {
  useEffect(() => {
    if (typeof window === 'undefined') return
    if (hash) return
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' in window ? 'instant' : 'auto' })
    // Scrolling alone leaves a screen reader where the last page was, so focus moves too.
    document.getElementById('main')?.focus({ preventScroll: true })
  }, [pathname, hash])
}

/**
 * Some internal links are plain anchors (PricingCard and other design system
 * CTAs). Catching clicks on the document routes them in the app instead of
 * reloading the page.
 */
function useGlobalLinkInterception(navigate) {
  useEffect(() => {
    if (typeof document === 'undefined') return
    const handler = event => {
      if (event.defaultPrevented) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button === 1) {
        return
      }
      const anchor = event.target.closest?.('a[href]')
      if (!anchor) return
      const href = anchor.getAttribute('href')
      if (!href || !href.startsWith('/')) return
      if (anchor.target === '_blank' || anchor.hasAttribute('download')) return
      if (anchor.dataset.routerSkip === 'true') return
      // Cross-origin anchors with absolute URLs slip past the startsWith check.
      const url = new URL(anchor.href, window.location.origin)
      if (url.origin !== window.location.origin) return

      event.preventDefault()
      const isSamePath = url.pathname === window.location.pathname
      if (isSamePath && url.hash) {
        window.history.replaceState({}, '', `${url.pathname}${url.hash}`)
        document
          .getElementById(url.hash.slice(1))
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
      navigate(`${url.pathname}${url.hash || ''}`)
      if (url.hash) {
        requestAnimationFrame(() => {
          document
            .getElementById(url.hash.slice(1))
            ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        })
      }
    }
    document.addEventListener('click', handler)
    return () => document.removeEventListener('click', handler)
  }, [navigate])
}

/**
 * Picks the page for the current path: a standalone route first (drawn bare),
 * then a route from `RouteConstants.js`, then the 404 page. The last two render
 * inside SiteShell.
 */
export default function App() {
  const content = useContent()
  const { locale } = useLanguage()
  const { pathname, hash, navigate } = useLocation()

  useDocumentMeta(content, pathname, locale)
  useScrollToTopOnNavigate(pathname, hash)
  useGlobalLinkInterception(navigate)

  const standalone = matchStandalone(pathname)
  if (standalone) {
    const Standalone = standalone.component
    return (
      <Suspense fallback={<RouteFallback />}>
        <Standalone />
      </Suspense>
    )
  }

  const matched = matchRoute(pathname)
  const PageComponent = matched ? matched.component : NOT_FOUND

  return (
    <SiteShell>
      <Suspense fallback={<RouteFallback hero={matched?.hero} />}>
        <PageComponent />
      </Suspense>
    </SiteShell>
  )
}
