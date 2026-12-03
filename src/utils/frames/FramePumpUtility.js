// Runs `draw(t, resumed)` only while the element is on screen and the tab is visible; `resumed`
// is true on the first frame after a pause. Returns a function that stops the loop.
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
