import { useReducedMotion } from 'framer-motion'
import { hexToUnitRgb, useTokenColors } from '@deluxfit/ds'
import { Aurora, Particles, Threads } from '@/components/reactbits'

const AURORA_TOKENS = ['--df-aurora-deep', '--df-aurora-mid', '--df-aurora-black']
const PARTICLE_TOKENS = ['--df-accent-bright', '--df-accent', '--df-text']
const THREAD_TOKENS = ['--df-accent-deep']

/**
 * @param {object} props
 * @param {'aurora'|'particles'|'threads'} [props.variant='aurora']
 * @param {string} [props.className] - extra classes on the positioning layer
 * @param {number} [props.opacity=0.6] - overall canvas opacity
 */
export default function AnimatedBackdrop({ variant = 'aurora', className = '', opacity = 0.6 }) {
  const prefersReducedMotion = useReducedMotion()
  const auroraStops = useTokenColors(AURORA_TOKENS)
  const particleColors = useTokenColors(PARTICLE_TOKENS)
  const [threadColor] = useTokenColors(THREAD_TOKENS)

  if (prefersReducedMotion) return null

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${className}`}
      style={{ opacity }}
    >
      {variant === 'aurora' && auroraStops.length > 0 && (
        <Aurora colorStops={auroraStops} amplitude={0.55} blend={0.32} speed={0.55} />
      )}
      {variant === 'particles' && particleColors.length > 0 && (
        <Particles
          particleColors={particleColors}
          particleCount={170}
          particleSpread={12}
          speed={0.06}
          particleBaseSize={70}
          moveParticlesOnHover
          alphaParticles
          disableRotation={false}
        />
      )}
      {variant === 'threads' && threadColor && (
        <Threads color={hexToUnitRgb(threadColor)} amplitude={1.1} distance={0.35} />
      )}
    </div>
  )
}
