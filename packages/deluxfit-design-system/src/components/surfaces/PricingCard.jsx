import { forwardRef } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { cn } from '../../utils/classes/ClassNameUtility'
import { SplitHeading } from '../typography/SplitHeading'
import { Badge } from '../typography/Badge'
import { Button } from '../controls/Button'

/**
 * One program and its price. The recommended tier gets a red band, not a
 * bigger card, because scaling a card blurs its text. `ctaHref` starting with
 * `/` or `#` stays in the app; any other URL opens in a new tab with safe rel
 * attributes.
 */
export const PricingCard = forwardRef(function PricingCard(
  {
    className,
    name,
    price,
    period,
    description,
    includes = [],
    ctaLabel,
    ctaHref,
    highlighted = false,
    badgeLabel = 'Most Popular',
    ...props
  },
  ref
) {
  const isInternal =
    typeof ctaHref === 'string' && (ctaHref.startsWith('/') || ctaHref.startsWith('#'))
  return (
    <div
      ref={ref}
      className={cn(
        // Sized to the card's own width, not the screen's, so a long price doesn't
        // overflow the card.
        'group/card relative flex flex-col overflow-hidden rounded-df-xl transition-shadow duration-df-base ease-df-out [container-type:inline-size]',
        highlighted
          ? 'bg-df-surface-2 bg-df-surface-gradient-elevated shadow-df-accent'
          : 'bg-df-surface bg-df-surface-gradient shadow-df-md hover:shadow-df-lg',
        className
      )}
      {...props}
    >
      {/* The red band marks the recommended card. The others keep a thin strip in
          the same place, so all cards share one outline. */}
      <div
        className={cn(
          'flex items-center justify-between gap-3 px-6 py-3 sm:px-8',
          highlighted
            ? 'bg-df-accent bg-df-accent-gradient text-df-on-accent'
            : 'border-b border-df-border text-df-text-faint'
        )}
      >
        <span className="text-[11px] font-700 uppercase tracking-[0.18em]">
          {highlighted ? badgeLabel : name}
        </span>
        {highlighted ? (
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-df-full bg-df-on-accent opacity-80"
          />
        ) : (
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-df-full bg-df-accent" />
        )}
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        {/* Past 25rem of width, the tier and price take a left column and the list runs
            beside them, so a two-across grid keeps the price large and the list short. */}
        <div className="flex flex-1 flex-col [@container(min-width:25rem)]:grid [@container(min-width:25rem)]:grid-cols-[minmax(0,14rem)_1fr] [@container(min-width:25rem)]:gap-x-8">
          <div className="flex flex-col [@container(min-width:25rem)]:border-r [@container(min-width:25rem)]:border-df-border [@container(min-width:25rem)]:pr-8">
            <div className="flex flex-col items-start gap-3">
              {highlighted && (
                <Badge tone="accent" variant="soft" size="md">
                  {name}
                </Badge>
              )}
              {!highlighted && (
                <SplitHeading as="h3" size="card" text={name} className="text-df-text" />
              )}
            </div>

            <div className="mt-5 flex items-end gap-2">
              <span
                className={cn(
                  'font-400 font-display text-[clamp(3rem,32cqi,5.5rem)] tabular-nums leading-[0.8] tracking-[-0.03em] [@container(min-width:25rem)]:text-[4.75rem]',
                  highlighted ? 'text-df-text' : 'text-df-text'
                )}
              >
                {price}
              </span>
              {period && (
                <span className="shrink-0 pb-1.5 text-[13px] font-600 uppercase tracking-[0.1em] text-df-text-faint">
                  {period}
                </span>
              )}
            </div>

            {description && (
              <p className="mt-5 text-[15px] leading-relaxed text-df-text-muted">{description}</p>
            )}
          </div>

          <ul className="mt-6 flex flex-1 flex-col gap-3 border-t border-df-border pt-6 [@container(min-width:25rem)]:mt-0 [@container(min-width:25rem)]:border-t-0 [@container(min-width:25rem)]:pt-0">
            {includes.map(feature => (
              <li
                key={feature}
                className="flex items-start gap-3 text-[14px] leading-snug text-df-text-muted"
              >
                <span
                  className={cn(
                    'mt-px flex h-5 w-5 shrink-0 items-center justify-center rounded-df-full',
                    highlighted
                      ? 'bg-df-accent bg-df-accent-gradient text-df-on-accent'
                      : 'bg-df-accent-soft text-df-accent-bright'
                  )}
                >
                  <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                </span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <Button
          asChild
          variant={highlighted ? 'primary' : 'secondary'}
          size="lg"
          block
          className="mt-7"
        >
          {isInternal ? (
            <a href={ctaHref}>
              {ctaLabel}
              <ArrowRight
                className="h-4 w-4 transition-transform duration-df-base ease-df-out group-hover/card:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          ) : (
            <a href={ctaHref} target="_blank" rel="noopener noreferrer">
              {ctaLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </Button>
      </div>
    </div>
  )
})
