// Used by the build only (`scripts/FirstScreenService.js`): each public page as HTML.
import { renderToStaticMarkup } from 'react-dom/server'
import AppRoot from '@/components/layout/AppRoot'
import en from '@/constants/language/EnglishContentConstants'
import { NOT_FOUND, ROUTES } from '@/constants/routes/RouteConstants'
import { setBuiltPath } from '@/hooks/routes/useLocation'
import { pageHead } from '@/utils/site/PageHeadUtility'

// Any address that is not a page, so the app draws its not-found page.
const UNKNOWN_PATH = '/404'

async function renderPage(path, Page) {
  await Page.preload?.()
  setBuiltPath(path)
  return { path, html: renderToStaticMarkup(<AppRoot />), head: pageHead(en, path) }
}

export async function renderPages() {
  const pages = []
  for (const { path, component } of ROUTES) pages.push(await renderPage(path, component))
  return { pages, notFound: await renderPage(UNKNOWN_PATH, NOT_FOUND) }
}
