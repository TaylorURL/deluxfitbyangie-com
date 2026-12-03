import { Badge } from '../typography/Badge'
import { cn } from '../../utils/classes/ClassNameUtility'
import { SplitHeading } from '../typography/SplitHeading'

/**
 * The one header for every panel in the portal and the coach dashboard: title,
 * then count, then actions. The accent period sets a panel title apart from the
 * page title.
 *
 * @param {object} props
 * @param {string} props.title
 * @param {number} [props.count] - the figure that qualifies the title
 * @param {string} [props.intro]
 * @param {React.ReactNode} [props.actions]
 */
export function PanelHeading({ title, count, intro, actions, className }) {
  return (
    <header className={cn('mb-7 flex flex-col gap-3', className)}>
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div className="flex min-w-0 items-end gap-3">
          <SplitHeading size="section" text={`${title}.`} accent="." className="min-w-0" />
          {count != null && (
            <Badge tone="neutral" variant="soft" size="md" className="mb-2 tabular-nums">
              {count}
            </Badge>
          )}
        </div>
        {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
      </div>
      {intro && (
        <p className="max-w-df-measure text-[15px] leading-relaxed text-df-text-muted">{intro}</p>
      )}
    </header>
  )
}
