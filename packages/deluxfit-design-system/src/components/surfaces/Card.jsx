import { forwardRef } from 'react'
import { cva } from 'class-variance-authority'
import { cn } from '../../utils/classes/ClassNameUtility'

/**
 * A card has a ring and no border, because the ring is the edge of every shadow
 * and a border would double it. `inset` is a row inside a Panel: a darker
 * background and no drop shadow. `interactive` is for a card that is a link or
 * button; on hover its ring darkens instead of lifting the card.
 */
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
