import { forwardRef } from 'react'
import { cva } from 'class-variance-authority'
import { cn } from '../../utils/classes/ClassNameUtility'

// No border, because the shadow's ring is already the edge and a border would double it.
// `inset` is a row inside a Panel.
const cardVariants = cva(
  'rounded-df-lg transition-[box-shadow,background-color] duration-df-base ease-df-out',
  {
    variants: {
      variant: {
        surface: 'bg-df-surface bg-df-surface-gradient shadow-df-md',
        elevated: 'bg-df-surface-2 bg-df-surface-gradient-elevated shadow-df-lg',
        inset: 'bg-df-surface-2 shadow-df-sm',
        glass: 'bg-df-glass-fill shadow-df-md backdrop-blur-xl',
      },
      padded: { true: 'p-5 sm:p-7', false: '' },
      interactive: { true: 'hover:shadow-df-lg', false: '' },
    },
    defaultVariants: { variant: 'surface', padded: true, interactive: false },
  }
)

export const Card = forwardRef(function Card(
  { className, variant, padded, interactive, ...props },
  ref
) {
  return (
    <div
      ref={ref}
      className={cn(cardVariants({ variant, padded, interactive, className }))}
      {...props}
    />
  )
})

export { cardVariants }
