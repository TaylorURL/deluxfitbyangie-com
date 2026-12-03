import { useId } from 'react'
import { buildSparkline } from '@/utils/charts/SparklineUtility'

/**
 * A chart of a number over time, used by both the portal and the coach
 * dashboard, so the coach and client see the same picture. The gradient id is
 * unique per chart, because two charts sharing an id would share one fill.
 */
export default function Sparkline({ values, width = 280, height = 48, label }) {
  const fillId = useId()
  if (!Array.isArray(values) || values.length < 2) return null

  const { line, area, last } = buildSparkline(values, { width, height })
  const [lastX, lastY] = last

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width="100%"
      height={height}
      preserveAspectRatio="none"
      role="img"
      {...(label ? { 'aria-label': label } : { 'aria-hidden': 'true' })}
      className="overflow-visible text-df-accent-bright"
    >
      <defs>
        <linearGradient id={fillId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.22" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#${fillId})`} stroke="none" />
      <path
        d={line}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={lastX} cy={lastY} r="3" fill="currentColor" />
    </svg>
  )
}
