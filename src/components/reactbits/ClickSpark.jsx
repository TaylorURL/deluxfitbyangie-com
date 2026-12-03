import { useRef, useEffect, useCallback } from 'react'

const ClickSpark = ({
  sparkColor = 'var(--df-accent-bright)',
  sparkSize = 10,
  sparkRadius = 15,
  sparkCount = 8,
  duration = 400,
  easing = 'ease-out',
  extraScale = 1.0,
  className = '',
  children,
}) => {
  const canvasRef = useRef(null)
  const surfaceRef = useRef(null)
  const sparksRef = useRef([])
  const startTimeRef = useRef(null)
  const wakeRef = useRef(null)

  /*
   * The canvas covers the viewport, not the whole page: sparks last under half a
   * second at the click, and a page-sized canvas would use tens of megabytes and
   * be redrawn each time the page grows.
   */
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    let resizeTimeout

    const resizeCanvas = () => {
      const { width, height } = canvas.getBoundingClientRect()
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width
        canvas.height = height
      }
    }

    const handleResize = () => {
      clearTimeout(resizeTimeout)
      resizeTimeout = setTimeout(resizeCanvas, 100)
    }

    window.addEventListener('resize', handleResize)
    resizeCanvas()

    return () => {
      window.removeEventListener('resize', handleResize)
      clearTimeout(resizeTimeout)
    }
  }, [])

  const easeFunc = useCallback(
    t => {
      switch (easing) {
        case 'linear':
          return t
        case 'ease-in-out':
          return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t
        default:
          return t * (2 - t)
      }
    },
    [easing]
  )

  /* Run the loop only while a spark is showing, so an empty canvas doesn't keep the CPU busy. */
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    let animationId = 0

    const draw = timestamp => {
      if (!startTimeRef.current) {
        startTimeRef.current = timestamp
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      sparksRef.current = sparksRef.current.filter(spark => {
        const elapsed = timestamp - spark.startTime
        if (elapsed >= duration) {
          return false
        }

        const progress = elapsed / duration
        const eased = easeFunc(progress)

        const distance = eased * sparkRadius * extraScale
        const lineLength = sparkSize * (1 - eased)

        const x1 = spark.x + distance * Math.cos(spark.angle)
        const y1 = spark.y + distance * Math.sin(spark.angle)
        const x2 = spark.x + (distance + lineLength) * Math.cos(spark.angle)
        const y2 = spark.y + (distance + lineLength) * Math.sin(spark.angle)

        ctx.strokeStyle = sparkColor
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.moveTo(x1, y1)
        ctx.lineTo(x2, y2)
        ctx.stroke()

        return true
      })

      animationId = sparksRef.current.length ? requestAnimationFrame(draw) : 0
    }

    wakeRef.current = () => {
      if (!animationId) animationId = requestAnimationFrame(draw)
    }

    return () => {
      wakeRef.current = null
      if (animationId) cancelAnimationFrame(animationId)
    }
  }, [sparkColor, sparkSize, sparkRadius, duration, easeFunc, extraScale])

  /*
   * Listen on the wrapper instead of using an onClick prop, so screen readers
   * don't treat this decorative div as something to click.
   */
  useEffect(() => {
    const surface = surfaceRef.current
    const canvas = canvasRef.current
    if (!surface || !canvas) return

    const onClick = event => {
      const rect = canvas.getBoundingClientRect()
      const x = event.clientX - rect.left
      const y = event.clientY - rect.top
      const now = performance.now()
      sparksRef.current.push(
        ...Array.from({ length: sparkCount }, (_, i) => ({
          x,
          y,
          angle: (2 * Math.PI * i) / sparkCount,
          startTime: now,
        }))
      )
      wakeRef.current?.()
    }

    surface.addEventListener('click', onClick)
    return () => surface.removeEventListener('click', onClick)
  }, [sparkCount])

  return (
    <div ref={surfaceRef} className={`relative h-full w-full ${className}`}>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 block h-full w-full select-none"
      />
      {children}
    </div>
  )
}

export default ClickSpark
