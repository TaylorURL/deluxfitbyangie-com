import { cn } from '../../utils/classes/ClassNameUtility'

/**
 * Progress toward a target, drawn as a bar. It uses role `meter` so screen
 * readers read the value. The fill scales on the x axis so it animates cheaply.
 */
export function Meter({ className, value, max = 100, label, tone = 'accent', children }) {
  const share = max > 0 ? Math.min(1, Math.max(0, value / max)) : 0
  const fill = {
    accent: 'bg-df-accent',
    positive: 'bg-df-positive',
    warning: 'bg-df-warning',
    neutral: 'bg-df-text-faint',
  }[tone]

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      {children}
      <div
        role="meter"
        aria-label={label}
        aria-valuenow={Math.round(value)}
        aria-valuemin={0}
        aria-valuemax={max}
        className="h-1.5 w-full overflow-hidden rounded-df-full bg-df-surface-3"
      >
        <div
          aria-hidden="true"
          className={cn(
            'h-full w-full origin-left rounded-df-full transition-transform duration-df-slow ease-df-out',
            fill
          )}
          style={{ transform: `scaleX(${share})` }}
        />
      </div>
    </div>
  )
}
