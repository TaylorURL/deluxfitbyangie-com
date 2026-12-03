import { Skeleton, SkeletonText } from '@deluxfit/ds'

/** A loading placeholder shaped like the rows to come, so the page doesn't jump when they arrive. */
export function AdminLoading({ label = 'Loading…', rows = 4 }) {
  return (
    <div role="status" aria-busy="true" className="space-y-3 py-2">
      <span className="sr-only">{label}</span>
      {Array.from({ length: rows }, (_, index) => (
        <div key={index} className="flex items-center gap-4">
          <Skeleton className="h-10 w-10 shrink-0 rounded-df-full" />
          <SkeletonText className="flex-1" lines={2} />
        </div>
      ))}
    </div>
  )
}
