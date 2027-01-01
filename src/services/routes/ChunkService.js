// A deploy replaces the hashed chunk files, so a visitor on the old build can ask for a file that is gone.
// A retry covers a network blip; if the file really is gone, reload once (only once, so it can't loop).

import { lazy } from 'react'

const RELOAD_KEY = 'deluxfit:chunk-reload'

// Long enough that a reload which did not fix anything cannot cycle, short
// enough that a second deploy later in the same visit is still recoverable.
const RELOAD_WINDOW_MS = 30000

const RETRY_DELAY_MS = 600

// Each browser's message when a module request gets back something that isn't a module. The
// message is the only clue, since it's a plain TypeError.
const CHUNK_FAILURE =
  /dynamically imported module|importing a module script failed|valid javascript mime type|failed to load module script|failed to fetch/i

// True for a module the browser couldn't load, not an error the module threw while running.
export function isChunkLoadError(error) {
  const message = String((error && error.message) || error || '')
  return CHUNK_FAILURE.test(message)
}

// Returns whether the reload started. Without storage (some privacy modes) there is no record
// of a past reload, so it never reloads, to avoid a loop.
export function reloadForCurrentBuild() {
  if (typeof window === 'undefined') return false
  try {
    const last = Number(window.sessionStorage.getItem(RELOAD_KEY)) || 0
    if (Date.now() - last < RELOAD_WINDOW_MS) return false
    window.sessionStorage.setItem(RELOAD_KEY, String(Date.now()))
  } catch {
    return false
  }
  window.location.reload()
  return true
}

// Retries once and never reloads: for a file the page can do without, since a reload would
// clear a form the visitor is filling in.
export function retryImport(load) {
  return load().catch(error => {
    if (!isChunkLoadError(error)) throw error
    return new Promise(resolve => setTimeout(resolve, RETRY_DELAY_MS)).then(load)
  })
}

// Wraps the `import()` itself, so it also covers loaders that aren't components
// (the Spanish content, the auth client).
export function importChunk(load) {
  return retryImport(load).catch(error => {
    if (isChunkLoadError(error)) reloadForCurrentBuild()
    throw error
  })
}

// `preload` fetches the page ahead of rendering it. Once it has, the component resolves at once,
// so the page's first render is the page and not its placeholder.
export function lazyChunk(load) {
  let ready = null
  const Page = lazy(() => (ready ? { then: resolve => resolve(ready) } : importChunk(load)))
  Page.preload = () =>
    importChunk(load).then(module => {
      ready = module
    })
  return Page
}

/** A component that is only decoration: when its file can't load, nothing is drawn in its place. */
export function lazyDecoration(load) {
  return lazy(() => retryImport(load).catch(() => ({ default: () => null })))
}
