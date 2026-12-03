import { cn } from '../../utils/classes/ClassNameUtility'

/**
 * The only loading placeholder; every loading state uses it. The shimmer moves
 * with `transform` so it stays off the busy main thread, and is skipped under
 * reduced motion. Each placeholder is `aria-hidden`; the region announces
 * "loading" once.
 */
export function Skeleton({ className, radius = 'sm', ...props }) {
  const corner = {
    xs: 'rounded-df-xs',
    sm: 'rounded-df-sm',
    md: 'rounded-df-md',
    lg: 'rounded-df-lg',
    full: 'rounded-df-full',
  }[radius]

  return (
    <div
      aria-hidden="true"
      className={cn('relative overflow-hidden bg-df-surface-2', corner, className)}
      {...props}
    >
      <span className="absolute inset-0 animate-df-shimmer bg-gradient-to-r from-transparent via-df-surface-3 to-transparent motion-reduce:hidden" />
    </div>
  )
}

/** Lines of placeholder text, with the last one short like a real paragraph. */
export function SkeletonText({ lines = 3, className }) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      {Array.from({ length: lines }, (_, index) => (
        <Skeleton key={index} className={cn('h-3.5', index === lines - 1 ? 'w-3/5' : 'w-full')} />
      ))}
    </div>
  )
}
