/*
 * Each deploy replaces the hashed chunk files, so a visitor still on the old
 * build can ask for a file that no longer exists. A failed `import()` inside
 * `lazy` unmounts the whole page. A retry covers a network blip; if the file
 * is really gone, reload once to get the current build. Only once, so a reload
 * that doesn't help can't loop.
 */

import { lazy } from 'react'

const RELOAD_KEY = 'deluxfit:chunk-reload'

// Long enough that a reload which did not fix anything cannot cycle, short
// enough that a second deploy later in the same visit is still recoverable.
const RELOAD_WINDOW_MS = 30000

const RETRY_DELAY_MS = 600

/*
 * The error each browser gives when a module request returns something that
 * isn't a module. The message is the only clue: it's a plain TypeError. Safari
 * names the MIME type, `text/html`, because missing paths are answered with
 * `index.html`.
 */
const CHUNK_FAILURE =
  /dynamically imported module|importing a module script failed|valid javascript mime type|failed to load module script|failed to fetch/i

/**
 * Whether an error is a module the browser could not load, rather than one the
 * module threw once it was running.
 *
 * @param {unknown} error
 * @returns {boolean}
 */
export function isChunkLoadError(error) {
  const message = String((error && error.message) || error || '')
  return CHUNK_FAILURE.test(message)
}

/**
 * Reload the page, at most once per visit per window. Returns whether the
 * reload started. Without storage (some privacy modes) there is no record of
 * a past reload, so it doesn't reload at all, to avoid a loop.
 *
 * @returns {boolean}
 */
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

/**
 * Load a chunk: retry once, then reload onto the current build. It wraps the
 * `import()` itself, so it also covers loaders that aren't components (the
 * Spanish content, the auth client), which would otherwise hang forever.
 *
 * @template T
 * @param {() => Promise<T>} load
 * @returns {Promise<T>}
 */
export function importChunk(load) {
  return load().catch(error => {
    if (!isChunkLoadError(error)) throw error
    return new Promise(resolve => setTimeout(resolve, RETRY_DELAY_MS))
      .then(load)
      .catch(retryFailure => {
        reloadForCurrentBuild()
        throw retryFailure
      })
  })
}

/**
 * `React.lazy` over `importChunk`.
 *
 * @param {() => Promise<{ default: import('react').ComponentType }>} load
 * @returns {import('react').LazyExoticComponent<import('react').ComponentType>}
 */
export function lazyChunk(load) {
  return lazy(() => importChunk(load))
}
