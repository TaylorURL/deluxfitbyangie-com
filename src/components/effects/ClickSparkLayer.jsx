import { useTokenColors } from '@deluxfit/ds'
import { ClickSpark } from '@/components/reactbits'

const SPARK_TOKENS = ['--df-accent-bright']

/**
 * A red spark burst on every click, across the whole site. The canvas can't use
 * `var()`, so the accent color is read from its token first.
 */
export default function ClickSparkLayer({ children }) {
  const [sparkColor] = useTokenColors(SPARK_TOKENS)

  if (!sparkColor) return <div className="min-h-dvh">{children}</div>

  return (
    <ClickSpark
      className="min-h-dvh"
      sparkColor={sparkColor}
      sparkCount={10}
      sparkRadius={18}
      sparkSize={11}
      duration={450}
    >
      {children}
    </ClickSpark>
  )
}
