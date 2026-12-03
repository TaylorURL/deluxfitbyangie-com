import { useId } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '../../utils/classes/ClassNameUtility'

const MotionSpan = motion.span

/**
 * A short set of choices, all shown at once so they can be compared. The
 * selected background moves between segments on a shared layout id, which
 * animates with a transform and never changes layout.
 */
export function SegmentedControl({
  className,
  value,
  onChange,
  options,
  label,
  size = 'md',
  invalid,
  ...props
}) {
  const layoutId = useId()
  const prefersReducedMotion = useReducedMotion()

  return (
    <div
      {...props}
      role="radiogroup"
      aria-label={label}
      className={cn(
        'inline-flex w-full max-w-full items-center gap-1 overflow-x-auto rounded-df-sm border bg-df-surface p-1',
        invalid ? 'border-df-danger' : 'border-df-border',
        '[-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
        className
      )}
    >
      {options.map(option => {
        const selected = option.value === value
        const Icon = option.icon
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(option.value)}
            className={cn(
              'relative isolate inline-flex flex-1 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-df-xs px-3 font-700 uppercase tracking-[0.12em] transition-colors duration-df-fast ease-df-out',
              size === 'sm' ? 'h-df-control-sm text-[11px]' : 'h-df-control text-[12px]',
              selected ? 'text-df-on-accent' : 'text-df-text-muted hover:text-df-text'
            )}
          >
            {selected && (
              <MotionSpan
                aria-hidden="true"
                layoutId={layoutId}
                className="absolute inset-0 -z-10 rounded-df-xs bg-df-accent"
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { type: 'tween', duration: 0.18, ease: [0.22, 1, 0.36, 1] }
                }
              />
            )}
            {Icon && <Icon aria-hidden="true" className="h-4 w-4 shrink-0" />}
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
