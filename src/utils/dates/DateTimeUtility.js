/**
 * Date and time formatters for the coach dashboard and the client portal. Both
 * return an em dash for null or empty input, so callers can pass raw row
 * values. Times are shown in the studio's time zone, so the coach and a client
 * in another zone see the same time for one booking.
 */
import { ZONE } from '@/utils/dates/TimeZoneUtility'

const DATE_OPTIONS = { timeZone: ZONE, year: 'numeric', month: 'short', day: 'numeric' }
const DATE_TIME_OPTIONS = {
  timeZone: ZONE,
  month: 'short',
  day: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
}
const DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/

/**
 * A date like "Jan 5, 2026". Returns "—" for null/empty input.
 * A bare `YYYY-MM-DD` is read and written in UTC; converted to a local zone it
 * would show as the day before.
 */
export function formatDate(value, options = DATE_OPTIONS) {
  if (!value) return '—'
  if (DATE_ONLY.test(String(value))) {
    return new Date(`${value}T00:00:00Z`).toLocaleDateString('en-US', {
      ...options,
      timeZone: 'UTC',
    })
  }
  return new Date(value).toLocaleDateString('en-US', options)
}

/** A date + time like "Jan 5, 3:30 PM". Returns "—" for null/empty input. */
export function formatDateTime(value, options = DATE_TIME_OPTIONS) {
  return value ? new Date(value).toLocaleString('en-US', options) : '—'
}
