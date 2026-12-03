/*
 * Every image the site serves, with its size and the smaller widths it comes in,
 * so `srcset` lets a phone download a small file. `scripts/images.py` writes the
 * smaller files and this table; run it after adding a photo to `public/brand`.
 */
const SOURCES = {
  '/brand/gym-back-squat-discipline.webp': {
    width: 1600,
    height: 2240,
    variants: [480, 800, 1200],
  },
  '/brand/gym-barbell-squat.webp': { width: 1600, height: 2240, variants: [480, 800, 1200] },
  '/brand/gym-battle-ropes.webp': { width: 1600, height: 2240, variants: [480, 800, 1200] },
  '/brand/gym-dumbbell-deadlift.webp': { width: 1600, height: 2240, variants: [480, 800, 1200] },
  '/brand/gym-lat-pulldown.webp': { width: 1600, height: 2240, variants: [480, 800, 1200] },
  '/brand/gym-leg-press.webp': { width: 1600, height: 1142, variants: [480, 800, 1200] },
  '/brand/gym-squat-rack-portrait.webp': { width: 1600, height: 2240, variants: [480, 800, 1200] },
  '/brand/studio-back-pose.webp': { width: 1600, height: 2240, variants: [480, 800, 1200] },
  '/brand/studio-cobra-stretch.webp': { width: 1600, height: 2240, variants: [480, 800, 1200] },
  '/brand/studio-dumbbell-side-pose.webp': {
    width: 1600,
    height: 2400,
    variants: [480, 800, 1200],
  },
  '/brand/studio-kettlebell-portrait.webp': {
    width: 1600,
    height: 2240,
    variants: [480, 800, 1200],
  },
  '/brand/studio-portrait-dumbbells.webp': {
    width: 1600,
    height: 2240,
    variants: [480, 800, 1200],
  },
  '/brand/studio-red-mat-seated.webp': { width: 1600, height: 2240, variants: [480, 800, 1200] },
  '/brand/studio-seated-portrait.webp': { width: 1600, height: 2400, variants: [480, 800, 1200] },
  '/brand/studio-step-up-dumbbell.webp': { width: 1600, height: 2400, variants: [480, 800, 1200] },
  '/brand/transformation-1.webp': { width: 1080, height: 1350, variants: [480, 800] },
  '/brand/transformation-2.webp': { width: 1080, height: 1350, variants: [480, 800] },
  '/brand/transformation-3.webp': { width: 1080, height: 1350, variants: [480, 800] },
  '/brand/transformation-4.webp': { width: 1080, height: 1350, variants: [480, 800] },
  '/brand/transformation-5.webp': { width: 1080, height: 1350, variants: [480, 800] },
  '/brand/transformation-6.webp': { width: 1080, height: 1350, variants: [480, 800] },
  '/brand/transformation-7.webp': { width: 1080, height: 1350, variants: [480, 800] },
  '/deluxfit-logo.webp': { width: 946, height: 308, variants: [320, 640] },
}

/**
 * The intrinsic box of a source, so an `img` can declare it and hold its space.
 *
 * @param {string} src - a site-absolute path under `public`
 * @returns {{ width: number, height: number } | undefined}
 */
export function imageBox(src) {
  return SOURCES[src]
}

/**
 * A `srcset` offering every variant that is smaller than the original, plus the
 * original itself at its own width.
 *
 * @param {string} src - a site-absolute path under `public`
 * @returns {string | undefined} undefined when the source has no variants, which
 *   leaves the `img` with its single `src` rather than a broken candidate list
 */
export function imageSrcSet(src) {
  const source = SOURCES[src]
  if (!source) return undefined
  const stem = src.replace(/\.webp$/, '')
  const candidates = source.variants.map(width => `${stem}-${width}.webp ${width}w`)
  if (!candidates.length) return undefined
  return [...candidates, `${src} ${source.width}w`].join(', ')
}

/*
 * A failed `img` request never retries on its own, so the picture stays empty
 * until a reload. This retries with growing delays long enough to outlast a
 * dropped connection, skips tries while the browser is offline, and tries again
 * as soon as it comes back online. Retries are capped, and the cap resets when
 * the connection returns.
 *
 * Each retry asks for the same URL: clearing and restoring the attributes in one
 * step makes the browser fetch again. A changed URL such as `?retry=1` would
 * miss the edge cache and show up in monitoring as a different file.
 *
 * Reports the outcome, not each try: the entry document reports the first
 * failure, and this file reports once if the retries run out.
 */
const RECOVERY_ATTEMPTS = 4

/** Short at first, then long enough to outlast a connection that is switching networks. */
const RECOVERY_DELAYS_MS = [350, 1400, 5000, 15000]

/** Images whose last ask failed, still on the page and still showing nothing. */
const waiting = new Set()

let watchingTheConnection = false

/** Asks for the URLs the markup wanted, again, exactly as they were written. */
function askAgain(image) {
  // Stop if the image is gone or has loaded since this retry was queued.
  // Clearing `src` on a loaded image would blank a picture already showing.
  if (!image.isConnected || image.dataset.retryFrom === undefined || image.naturalWidth > 0) {
    waiting.delete(image)
    return
  }
  const src = image.dataset.retryFrom
  const srcSet = image.dataset.retryFromSet
  image.removeAttribute('srcset')
  image.removeAttribute('src')
  if (srcSet) image.setAttribute('srcset', srcSet)
  if (src) image.setAttribute('src', src)
}

/**
 * Reports once that an image never loaded, with how many tries over how long.
 * Uses `console.error`, which the entry document listens to.
 */
function reportRecoveryFailed(image) {
  if (image.dataset.retryGaveUp !== undefined) return
  image.dataset.retryGaveUp = ''
  const asks = RECOVERY_ATTEMPTS + 1
  const seconds = Math.round(RECOVERY_DELAYS_MS.reduce((total, ms) => total + ms, 0) / 1000)
  console.error(
    `Failed to load img: ${image.dataset.retryFrom || '(no src)'} - still failing after ${asks} asks over ${seconds}s`
  )
}

/**
 * Retries every still-empty image when the browser comes back online. Added on
 * the first failure, so a visit with no failures never adds it.
 */
function watchTheConnection() {
  if (watchingTheConnection) return
  watchingTheConnection = true
  window.addEventListener('online', () => {
    for (const image of [...waiting]) {
      if (!image.isConnected || image.naturalWidth > 0) {
        waiting.delete(image)
        continue
      }
      // Coming back online starts the tries over.
      image.dataset.retrySpent = '0'
      delete image.dataset.retryGaveUp
      askAgain(image)
    }
  })
}

/*
 * Clear the retry state when the picture loads, so the next drop is treated as
 * a new failure with a full set of retries. Without this, a connection that
 * drops several times would use up the retries and leave the image empty.
 */

/**
 * Clears the retry state from an image that has loaded. Wire it to `onLoad` on
 * any `img` that uses `recoverImage`.
 *
 * @param {{ currentTarget: HTMLImageElement }} event - the element's own load event
 */
export function imageArrived(event) {
  const image = event?.currentTarget
  if (!image) return
  waiting.delete(image)
  if (image.dataset.retryFrom === undefined) return
  delete image.dataset.retrySpent
  delete image.dataset.retryGaveUp
  delete image.dataset.retryFrom
  delete image.dataset.retryFromSet
}

/**
 * Retries an image that failed to load, with growing delays, and again as soon
 * as the connection returns. Wire it to `onError` on any `img` people should see.
 *
 * @param {{ currentTarget: HTMLImageElement }} event - the element's own error event
 */
export function recoverImage(event) {
  const image = event?.currentTarget
  if (!image || !image.isConnected) return
  // Save the URLs from the markup on the first failure, so every retry uses them.
  if (image.dataset.retryFrom === undefined) {
    image.dataset.retryFrom = image.getAttribute('src') || ''
    image.dataset.retryFromSet = image.getAttribute('srcset') || ''
  }
  waiting.add(image)
  watchTheConnection()
  // Don't spend a try while offline; the online handler retries when the connection returns.
  if (navigator.onLine === false) return
  const spent = Number(image.dataset.retrySpent || 0)
  if (spent >= RECOVERY_ATTEMPTS) {
    reportRecoveryFailed(image)
    return
  }
  image.dataset.retrySpent = String(spent + 1)
  window.setTimeout(() => askAgain(image), RECOVERY_DELAYS_MS[spent])
}
