/*
 * React Bits — vendored animated component library (reactbits.dev)
 *
 * React Bits ships shadcn-style: each component is pulled from the registry at
 * https://reactbits.dev/r/<Name>-JS-TW.json and lives in-tree as source we own,
 * rather than as an opaque npm dependency. These are the JS + Tailwind variants.
 *
 * Because the source is ours, it diverges from upstream and has to be kept that
 * way on any re-pull: `motion/react` imports are rewritten to `framer-motion`
 * (the same library, already a dependency — a second animation runtime buys
 * nothing), colour defaults resolve to `--df-*` tokens instead of the registry's
 * literals, and pointer physics run on motion values rather than React state.
 * The WebGL backdrops (Aurora / Particles / Threads) additionally pull in `ogl`.
 *
 * Only what a page renders is kept. A registry component nothing imports is a
 * component nobody is holding to the rest of the system.
 *
 * Everything is re-exported here under a single, named surface so pages import
 * from '@/components/reactbits'. Consumers gate the motion-heavy pieces behind
 * `useReducedMotion()` to honor the OS preference, exactly like the DS does.
 */

// Text animations
export { default as ShinyText } from './ShinyText'
export { default as GradientText } from './GradientText'
export { default as CountUp } from './CountUp'
export { default as BlurText } from './BlurText'
export { default as DecryptedText } from './DecryptedText'
export { ScrollVelocity } from './ScrollVelocity'

// Interaction + cards
export { default as SpotlightCard } from './SpotlightCard'
export { default as ClickSpark } from './ClickSpark'
export { default as Magnet } from './Magnet'

// WebGL backdrops (ogl)
export { default as Aurora } from './Aurora'
export { default as Particles } from './Particles'
export { default as Threads } from './Threads'
