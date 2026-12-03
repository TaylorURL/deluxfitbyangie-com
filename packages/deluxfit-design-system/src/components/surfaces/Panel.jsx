import { forwardRef } from 'react'
import { cva } from 'class-variance-authority'
import { cn } from '../../utils/classes/ClassNameUtility'

/**
 * A surface the user works in, like a form, a calendar or a set of controls.
 * Every form on the site uses it, so they all share one look.
 */
const panelVariants = cva('rounded-df-xl bg-df-surface bg-df-surface-gradient', {
  variants: {
    elevation: { flat: 'shadow-df-sm', raised: 'shadow-df-lg' },
    padded: { true: 'p-5 sm:p-8', false: '' },
  },
  defaultVariants: { elevation: 'raised', padded: true },
})

export const Panel = forwardRef(function Panel(
  { className, elevation, padded, as: Component = 'div', ...props },
  ref
) {
  return (
    <Component
      ref={ref}
      className={cn(panelVariants({ elevation, padded, className }))}
      {...props}
    />
  )
})

export { panelVariants }
