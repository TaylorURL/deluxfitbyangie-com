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

// `tone` sets `data-theme` on the section, so its colors switch together and it paints its own
// background. `layout="split"` keeps the header in view beside the content on wide screens.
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
