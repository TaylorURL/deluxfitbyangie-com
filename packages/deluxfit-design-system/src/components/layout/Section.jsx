import { forwardRef } from 'react'
import { cn } from '../../utils/classes/ClassNameUtility'
import { Container } from './Container'
import { SectionEyebrow } from '../typography/SectionEyebrow'
import { SplitHeading } from '../typography/SplitHeading'
import { Reveal } from '../motion/Reveal'

const SPACE = {
  sm: 'py-12 sm:py-16',
  md: 'py-14 sm:py-20',
  lg: 'py-16 sm:py-28',
  xl: 'py-20 sm:py-36',
}

const TONE_THEME = { dark: 'dark', light: 'light', gray: 'gray' }

/**
 * With `heading` or `eyebrow`, renders a left-aligned header: the eyebrow, a
 * large headline with one phrase in the accent color, and a subhead. Pass `bare`
 * for fully custom content. `tone` sets `data-theme` on the section, so its
 * colors switch together and the section paints its own background.
 *
 * @param {object} props
 * @param {'sm'|'md'|'lg'|'xl'} [props.space='lg']
 * @param {string} [props.eyebrow]
 * @param {React.ReactNode} [props.heading]
 * @param {string} [props.accent] - phrase within `heading` to set in the accent colour
 * @param {React.ReactNode} [props.subhead]
 * @param {'left'|'center'} [props.align='left']
 * @param {'sm'|'md'|'lg'|'xl'|'full'} [props.containerSize='lg'] - inner Container width
 * @param {boolean} [props.bare] - skip the inner Container/header entirely
 * @param {'dark'|'light'|'gray'} [props.tone] - section surface context
 * @param {'stack'|'split'} [props.layout='stack'] - `stack` puts the header above
 *   the content; `split` puts it in its own column on wide screens and keeps it
 *   in view while the content beside it scrolls
 */
export const Section = forwardRef(function Section(
  {
    className,
    space = 'lg',
    eyebrow,
    heading,
    accent,
    subhead,
    align = 'left',
    containerSize = 'lg',
    bare = false,
    tone,
    layout = 'stack',
    children,
    as: Component = 'section',
    ...props
  },
  ref
) {
  const hasHeader = Boolean(eyebrow || heading || subhead)
  const centered = align === 'center' && layout !== 'split'
  const split = layout === 'split' && hasHeader
  const themeAttr = tone ? TONE_THEME[tone] : undefined

  return (
    <Component
      ref={ref}
      data-theme={themeAttr}
      // `clip`, not `hidden`: `hidden` would make the section the box a sticky
      // child sticks to, so the split header would scroll away with it.
      className={cn(
        'relative overflow-clip',
        themeAttr && 'bg-df-bg text-df-text',
        SPACE[space] ?? SPACE.lg,
        className
      )}
      {...props}
    >
      {bare ? (
        children
      ) : (
        <Container
          size={containerSize}
          className={cn(
            split
              ? 'grid gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-x-16'
              : cn('flex flex-col', hasHeader && 'gap-8 sm:gap-12')
          )}
        >
          {hasHeader && (
            <Reveal
              className={cn(
                'flex flex-col',
                centered ? 'items-center text-center' : 'items-start text-left',
                split &&
                  'lg:sticky lg:top-[calc(var(--df-header-height)+2rem)] lg:col-span-5 lg:self-start'
              )}
            >
              {eyebrow && <SectionEyebrow>{eyebrow}</SectionEyebrow>}
              {heading && (
                <SplitHeading
                  text={heading}
                  accent={accent}
                  className={cn(
                    'mt-4 sm:mt-6',
                    centered ? 'max-w-[18ch]' : 'max-w-[20ch]',
                    split && 'lg:max-w-[14ch]'
                  )}
                />
              )}
              {subhead && (
                <p
                  className={cn(
                    'mt-5 max-w-2xl text-base leading-relaxed text-df-text-muted sm:mt-6 sm:text-lg',
                    centered && 'mx-auto'
                  )}
                >
                  {subhead}
                </p>
              )}
            </Reveal>
          )}
          <div className={cn(split && 'min-w-0 lg:col-span-7')}>{children}</div>
        </Container>
      )}
    </Component>
  )
})
