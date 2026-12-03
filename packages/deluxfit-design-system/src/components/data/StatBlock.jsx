import { forwardRef } from 'react'
import { cn } from '../../utils/classes/ClassNameUtility'
import { MicroLabel } from '../typography/MicroLabel'

const VALUE_SIZE = {
  md: 'text-[clamp(2.5rem,6vw,3.5rem)]',
  giant: 'text-[clamp(2.75rem,7vw,6.5rem)]',
}

export const StatBlock = forwardRef(function StatBlock(
  { className, value, label, accent = false, size = 'md', align = 'center', ...props },
  ref
) {
  return (
    <div
      ref={ref}
      className={cn(
        'flex flex-col gap-3',
        align === 'center' ? 'items-center text-center' : 'items-start text-left',
        className
      )}
      {...props}
    >
      <div
        className={cn(
          'font-400 font-display tabular-nums leading-[0.82] tracking-tight',
          VALUE_SIZE[size] ?? VALUE_SIZE.md,
          accent ? 'text-df-accent-bright' : 'text-df-text'
        )}
      >
        {value}
      </div>
      <MicroLabel as="div" className={cn(size === 'giant' && 'sm:text-xs')}>
        {label}
      </MicroLabel>
    </div>
  )
})
