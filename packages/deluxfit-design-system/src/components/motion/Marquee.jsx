import { forwardRef } from 'react'
import { cn } from '../../utils/classes/ClassNameUtility'

/**
 * Labels scrolling sideways in a seamless loop: the list is drawn twice and
 * the track moves one list's width. The copy is `aria-hidden` so screen
 * readers hear the labels once. It uses a CSS keyframe, so hover can pause it,
 * and it doesn't move under reduced motion. `tone="accent"` is a full red band.
 *
 * @param {object} props
 * @param {React.ReactNode[]} props.items
 * @param {'neutral'|'accent'} [props.tone='neutral']
 */
export const Marquee = forwardRef(function Marquee(
  { className, items = [], tone = 'neutral', ...props },
  ref
) {
  const accent = tone === 'accent'
  return (
    <div
      ref={ref}
      className={cn(
        'group relative overflow-hidden',
        accent
          ? 'bg-df-accent bg-df-accent-gradient py-3 text-df-on-accent sm:py-4'
          : '[mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]',
        className
      )}
      {...props}
    >
      <div
        className={cn(
          'flex w-max animate-df-marquee items-center group-hover:[animation-play-state:paused] motion-reduce:animate-none',
          accent ? 'gap-8 sm:gap-10' : 'gap-12'
        )}
      >
        {[...items, ...items].map((item, index) => (
          <span
            key={index}
            aria-hidden={index >= items.length}
            className={cn(
              'flex shrink-0 items-center',
              accent
                ? 'font-400 gap-8 font-display text-[clamp(1.25rem,2.6vw,1.75rem)] uppercase leading-none tracking-[0.02em] sm:gap-10'
                : 'text-sm font-600 uppercase tracking-widest text-df-text-faint'
            )}
          >
            {item}
            {accent && (
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-df-full bg-df-on-accent opacity-70"
              />
            )}
          </span>
        ))}
      </div>
    </div>
  )
})
