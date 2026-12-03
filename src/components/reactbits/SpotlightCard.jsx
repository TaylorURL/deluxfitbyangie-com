import { useCallback, useRef } from 'react'
import { cn } from '@deluxfit/ds'

/**
 * A card with a soft glow under the pointer. The pointer position goes straight
 * into a CSS variable, not React state, so mouse moves don't re-render. It uses
 * the system's normal card style.
 */
const SpotlightCard = ({
  children,
  className = '',
  spotlightColor = 'var(--df-accent-wash-soft)',
}) => {
  const cardRef = useRef(null)
  const glowRef = useRef(null)

  const move = useCallback(event => {
    const card = cardRef.current
    const glow = glowRef.current
    if (!card || !glow) return
    const rect = card.getBoundingClientRect()
    glow.style.setProperty('--spot-x', `${event.clientX - rect.left}px`)
    glow.style.setProperty('--spot-y', `${event.clientY - rect.top}px`)
  }, [])

  const show = useCallback(() => {
    if (glowRef.current) glowRef.current.style.opacity = '0.6'
  }, [])

  const hide = useCallback(() => {
    if (glowRef.current) glowRef.current.style.opacity = '0'
  }, [])

  return (
    <div
      ref={cardRef}
      onMouseMove={move}
      onFocus={show}
      onBlur={hide}
      onMouseEnter={show}
      onMouseLeave={hide}
      className={cn(
        'relative overflow-hidden rounded-df-md bg-df-surface p-5 shadow-df-sm transition-shadow duration-df-base ease-df-out hover:shadow-df-md sm:p-6',
        className
      )}
    >
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-df-slow ease-df-out"
        style={{
          background: `radial-gradient(circle at var(--spot-x, 50%) var(--spot-y, 50%), ${spotlightColor}, transparent 80%)`,
        }}
      />
      {children}
    </div>
  )
}

export default SpotlightCard
