import { Inbox } from 'lucide-react'
import { Button } from '../controls/Button'
import { cn } from '../../utils/classes/ClassNameUtility'
import { SplitHeading } from '../typography/SplitHeading'

/**
 * Shown when there's nothing yet, with a way forward where there is one. The
 * call to action is a plain anchor: the app routes internal clicks itself, so
 * this component doesn't need to know about routing.
 *
 * @param {object} props
 * @param {string} [props.title]
 * @param {string} props.body
 * @param {string} [props.ctaLabel]
 * @param {string} [props.ctaHref]
 * @param {React.ComponentType} [props.icon]
 */
export function EmptyState({ title, body, ctaLabel, ctaHref, icon: Icon = Inbox, className }) {
  return (
    <div
      className={cn(
        'df-grid relative overflow-hidden rounded-df-xl border border-dashed border-df-border-strong bg-df-surface px-6 py-14 text-center',
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_100%,var(--df-accent-wash-soft),transparent_70%)]"
      />
      <span
        aria-hidden="true"
        className="relative mx-auto mb-5 inline-flex h-12 w-12 items-center justify-center rounded-df-full bg-df-accent bg-df-accent-gradient text-df-on-accent shadow-df-key"
      >
        <Icon className="h-5 w-5" />
      </span>
      {/* The stack's gap spaces the parts, so a missing title or call to action leaves no hole. */}
      <div className="relative mx-auto flex max-w-md flex-col items-center gap-3">
        {title && <SplitHeading as="p" size="sub" text={title} />}
        <p className="text-[15px] leading-relaxed text-df-text-muted">{body}</p>
        {ctaLabel && ctaHref && (
          <Button asChild variant="secondary" size="md" className="mt-3">
            <a href={ctaHref}>{ctaLabel}</a>
          </Button>
        )}
      </div>
    </div>
  )
}
