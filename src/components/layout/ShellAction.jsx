import { cn } from '@deluxfit/ds'
import { Link } from '@/components/routing/Link'

/**
 * The chip in the corner of a signed-in shell: sign out, back to the site, or
 * into the dashboard. Below `sm` only the icon shows, so `label` is always the
 * accessible name. `native` uses a plain anchor, so leaving a signed-in shell
 * does a full page load and drops the portal or dashboard code.
 *
 * @param {object} props
 * @param {React.ComponentType} props.icon
 * @param {string} props.label - drawn from `sm` up, and the accessible name
 * @param {string} [props.href] - renders a link rather than a button
 * @param {boolean} [props.native] - a document load instead of a routed one
 * @param {'neutral'|'accent'} [props.tone]
 */
export default function ShellAction({
  icon: Icon,
  label,
  href,
  native,
  tone = 'neutral',
  className,
  ...props
}) {
  const Component = href ? (native ? 'a' : Link) : 'button'
  return (
    <Component
      aria-label={label}
      {...(href ? { href } : { type: 'button' })}
      className={cn(
        'group inline-flex h-11 shrink-0 cursor-pointer items-center gap-2 rounded-df-sm border px-3 text-[11px] font-700 uppercase tracking-[0.14em] [touch-action:manipulation]',
        'transition-colors duration-df-fast ease-df-out active:bg-df-surface-3 sm:px-4',
        tone === 'accent'
          ? 'border-df-accent bg-df-accent-softer text-df-accent-bright hover:bg-df-accent-soft'
          : 'border-df-border-strong text-df-text-muted hover:border-df-border-hover hover:bg-df-surface-2 hover:text-df-text',
        className
      )}
      {...props}
    >
      {Icon && <Icon aria-hidden="true" className="h-4 w-4" />}
      <span className="hidden sm:inline">{label}</span>
    </Component>
  )
}
