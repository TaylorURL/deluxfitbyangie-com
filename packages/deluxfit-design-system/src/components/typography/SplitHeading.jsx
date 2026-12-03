import { forwardRef } from 'react'
import { cva } from 'class-variance-authority'
import { cn } from '../../utils/classes/ClassNameUtility'

/**
 * A display headline with one phrase in the brand red: same font, same size,
 * never an italic serif swap. Pick from the five sizes and don't add a sixth.
 * `hero` is only for the home page's first screen; `card` is for a card in a grid.
 *
 * @param {object} props
 * @param {string} props.text - the full heading copy
 * @param {string} [props.accent] - the substring to set in the accent colour
 * @param {'hero'|'page'|'section'|'sub'|'card'} [props.size='section']
 * @param {string} [props.as='h2'] - heading element
 */
const headingVariants = cva('font-400 font-display uppercase text-df-text', {
  variants: {
    size: {
      hero: 'pb-[0.1em] text-[clamp(3.25rem,11vw,8.5rem)] leading-[0.84] tracking-[-0.025em]',
      page: 'pb-[0.1em] text-[clamp(2.75rem,8.5vw,6rem)] leading-[0.86] tracking-[-0.02em]',
      section: 'text-[clamp(2.25rem,6vw,4.25rem)] leading-[0.9] tracking-[-0.02em]',
      sub: 'text-[clamp(1.625rem,4vw,2.5rem)] leading-[0.98] tracking-[-0.01em]',
      card: 'text-[1.375rem] leading-[1.08] tracking-[0]',
    },
  },
  defaultVariants: { size: 'section' },
})
export { headingVariants }

export const SplitHeading = forwardRef(function SplitHeading(
  { className, text, accent, size, as: Component = 'h2', ...props },
  ref
) {
  const hasAccent = typeof text === 'string' && accent && text.includes(accent)
  const [before, after] = hasAccent ? text.split(accent) : [text, '']

  return (
    <Component ref={ref} className={cn(headingVariants({ size, className }))} {...props}>
      {before}
      {hasAccent && <span className="text-df-accent-bright">{accent}</span>}
      {after}
    </Component>
  )
})
