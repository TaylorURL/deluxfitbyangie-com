import { forwardRef } from 'react'
import { cn } from '../../utils/classes/ClassNameUtility'

/**
 * The smallest label: the word above a number, a legend, a column header.
 * `SectionEyebrow` is the larger label for a page section. `size="xs"` is for
 * dense menus and is the only size with wider letter-spacing, since at 10px the
 * normal spacing runs the letters together.
 */
const SIZE = {
  md: 'text-[11px] tracking-[0.14em]',
  xs: 'text-[10px] tracking-[0.2em]',
}

const TONE = {
  muted: 'text-df-text-muted',
  faint: 'text-df-text-faint',
  accent: 'text-df-accent-bright',
}

export const MicroLabel = forwardRef(function MicroLabel(
  { className, as: Component = 'p', size = 'md', tone = 'muted', ...props },
  ref
) {
  return (
    <Component
      ref={ref}
      className={cn('font-700 uppercase', SIZE[size], TONE[tone], className)}
      {...props}
    />
  )
})
