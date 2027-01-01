import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import AppErrorBoundary from '@/components/layout/AppErrorBoundary'
import AppRoot from '@/components/layout/AppRoot'
import { NOT_FOUND } from '@/constants/routes/RouteConstants'
import { matchRoute } from '@/utils/routes/RouteUtility'

const container = document.getElementById('root')

// The error boundary sits above the language provider, because loading
// language content can throw, and a boundary below it couldn't catch that.
function start() {
  createRoot(container).render(
    <StrictMode>
      <AppErrorBoundary>
        <AppRoot />
      </AppErrorBoundary>
    </StrictMode>
  )
}

// A public page arrives already drawn, and the app's first render replaces it. Waiting for the
// page's own chunk first means the page is replaced by itself and never by a placeholder.
if (container.hasChildNodes()) {
  const page = matchRoute(window.location.pathname)?.component ?? NOT_FOUND
  Promise.resolve(page.preload?.())
    .catch(() => {})
    .then(start)
} else {
  start()
}
