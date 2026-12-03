/**
 * Run a frame callback only while its element is on screen and the tab is
 * visible, so offscreen animations don't keep using the CPU.
 * `visibilitychange` covers hidden tabs, which the intersection observer misses.
 *
 * @param {HTMLElement} element - the element whose visibility gates the loop
 * @param {(t: number, resumed: boolean) => void} draw - the frame callback.
 *   `resumed` is true on the first frame after a pause, so a loop that adds up
 *   per-frame time can reset its clock instead of jumping.
 * @returns {() => void} stops the loop and releases its observers
 */
export function framePump(element, draw) {
  let frame = 0
  let onScreen = false
  let resumed = true

  const tick = t => {
    frame = requestAnimationFrame(tick)
    const first = resumed
    resumed = false
    draw(t, first)
  }

  const sync = () => {
    const shouldRun = onScreen && document.visibilityState !== 'hidden'
    if (shouldRun) {
      if (!frame) frame = requestAnimationFrame(tick)
    } else if (frame) {
      cancelAnimationFrame(frame)
      frame = 0
      resumed = true
    }
  }

  const observer = new IntersectionObserver(
    entries => {
      onScreen = entries.some(entry => entry.isIntersecting)
      sync()
    },
    { threshold: 0 }
  )
  observer.observe(element)
  document.addEventListener('visibilitychange', sync)

  return () => {
    if (frame) cancelAnimationFrame(frame)
    frame = 0
    observer.disconnect()
    document.removeEventListener('visibilitychange', sync)
  }
}
