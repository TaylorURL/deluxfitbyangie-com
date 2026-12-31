import { Suspense } from 'react'
import { useReducedMotion } from 'framer-motion'
import { hexToUnitRgb, useTokenColors } from '@deluxfit/ds'
import { documentDrawsInSoftware } from '@/services/rendering/SoftwareRendererService'
import { lazyDecoration } from '@/services/routes/ChunkService'

/* The canvases bring in `ogl` and shaders (about 64KB) for decoration. Loading them
   lazily lets the page render first instead of waiting for them. */
const Aurora = lazyDecoration(() => import('@/components/reactbits/Aurora'))
const Particles = lazyDecoration(() => import('@/components/reactbits/Particles'))
const Threads = lazyDecoration(() => import('@/components/reactbits/Threads'))

/* Whether this machine draws in software. index.html decides it before first paint, and it can't change. */
const SOFTWARE = documentDrawsInSoftware()

const AURORA_TOKENS = ['--df-aurora-deep', '--df-aurora-mid', '--df-aurora-black']
const PARTICLE_TOKENS = ['--df-accent-bright', '--df-accent', '--df-text']
const THREAD_TOKENS = ['--df-accent-deep']

export default function AnimatedBackdrop({ variant = 'aurora', className = '', opacity = 0.6 }) {
  const prefersReducedMotion = useReducedMotion()
  const auroraStops = useTokenColors(AURORA_TOKENS)
  const particleColors = useTokenColors(PARTICLE_TOKENS)
  const [threadColor] = useTokenColors(THREAD_TOKENS)

  // The stylesheet flattens the page without a GPU but can't reach a canvas.
  // Skipping the backdrop here means its chunk is never loaded.
  if (prefersReducedMotion || SOFTWARE) return null

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${className}`}
      style={{ opacity }}
    >
      <Suspense fallback={null}>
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
      </Suspense>
    </div>
  )
}
