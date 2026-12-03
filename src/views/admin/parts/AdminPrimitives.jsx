/* eslint-disable react-refresh/only-export-components --
 * The admin formatters (clientLabel, fmtDate, fmtDateTime, mapById) sit with
 * the components that use them; the rule only affects hot reload in dev. */
import {
  Badge,
  EmptyState,
  Panel,
  PanelHeading,
  Select,
  Skeleton,
  SkeletonText,
  Stat,
} from '@deluxfit/ds'
import { formatDate, formatDateTime } from '@/utils/dates/DateTimeUtility'

export function SectionCard({ children, className }) {
  return <Panel className={className}>{children}</Panel>
}

/** The design system's panel header and empty state, under the names the admin pages use. */
export { PanelHeading as SectionHeading, EmptyState as AdminEmpty }

/** A loading placeholder shaped like the rows to come, so the page doesn't jump when they arrive. */
export function AdminLoading({ label = 'Loading…', rows = 4 }) {
  return (
    <div role="status" aria-busy="true" className="space-y-3 py-2">
      <span className="sr-only">{label}</span>
      {Array.from({ length: rows }, (_, index) => (
        <div key={index} className="flex items-center gap-4">
          <Skeleton className="h-10 w-10 shrink-0 rounded-df-full" />
          <SkeletonText className="flex-1" lines={2} />
        </div>
      ))}
    </div>
  )
}

export function MetricTile({ label, value, icon: Icon, hint }) {
  return (
    <Panel
      elevation="flat"
      className="transition-shadow duration-df-base ease-df-out hover:shadow-df-md"
    >
      <Stat label={label} value={value} icon={Icon}>
        {hint && <p className="text-[13px] text-df-text-muted">{hint}</p>}
      </Stat>
    </Panel>
  )
}

const STATUS_TONE = {
  active: 'positive',
  confirmed: 'positive',
  past_due: 'warning',
  pending: 'warning',
  incomplete: 'neutral',
  canceled: 'neutral',
  archived: 'neutral',
}

export function StatusBadge({ status }) {
  if (!status) return null
  return (
    <Badge tone={STATUS_TONE[status] ?? 'neutral'} variant="soft" size="sm">
      {String(status)
        .replace(/_/g, ' ')
        .replace(/\b\w/g, letter => letter.toUpperCase())}
    </Badge>
  )
}

export const clientLabel = client =>
  client?.full_name || client?.email || client?.id?.slice(0, 8) || 'Client'

export function ClientSelect({ clients, value, onChange, placeholder = 'Select a client…', id }) {
  return (
    <Select id={id} value={value ?? ''} onChange={event => onChange(event.target.value)}>
      <option value="" disabled>
        {placeholder}
      </option>
      {clients.map(client => (
        <option key={client.id} value={client.id}>
          {clientLabel(client)}
          {client.email ? ` · ${client.email}` : ''}
        </option>
      ))}
    </Select>
  )
}

export const fmtDate = formatDate
export const fmtDateTime = formatDateTime

/** Index an array of `{ id }` records into a Map keyed by id, for O(1) lookups. */
export const mapById = items => new Map((items ?? []).map(item => [item.id, item]))
