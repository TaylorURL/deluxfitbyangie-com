import { Badge } from '@deluxfit/ds'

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
