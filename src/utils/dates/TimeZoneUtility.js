// Bookings use the studio's time zone, so 6 AM booked from anywhere is 6 AM at the studio.
// It is a named zone, not a fixed offset, because the offset changes with daylight saving.
export const ZONE = 'America/Chicago'

const DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/

/** The calendar date an instant falls on here, as `YYYY-MM-DD`. */
export function dayKey(value = new Date()) {
  const at = value instanceof Date ? value : new Date(value)
  if (Number.isNaN(at.getTime())) return ''
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(at)
}

/** The day of the week a date falls on here, as `Intl` numbers it from Sunday. */
export function weekdayOf(value) {
  const at = value instanceof Date ? value : new Date(value)
  const name = new Intl.DateTimeFormat('en-US', { timeZone: ZONE, weekday: 'short' }).format(at)
  return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(name)
}

function offsetAt(instant) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).formatToParts(instant)
  const read = type => Number(parts.find(part => part.type === type)?.value ?? 0)
  const reading = Date.UTC(
    read('year'),
    read('month') - 1,
    read('day'),
    read('hour') % 24,
    read('minute'),
    read('second')
  )
  return reading - instant.getTime()
}

// The offset is read twice: the first pass is a guess, and the second fixes it when the guess
// lands on the wrong side of a daylight saving change. Returns null for a bad date.
export function instantAt(date, hour = 0) {
  if (!DATE_ONLY.test(String(date ?? ''))) return null
  const wall = new Date(`${date}T${String(hour).padStart(2, '0')}:00:00Z`).getTime()
  if (Number.isNaN(wall)) return null
  const first = new Date(wall - offsetAt(new Date(wall)))
  return new Date(wall - offsetAt(first))
}

/** The day after a `YYYY-MM-DD`, still as a calendar date here. */
export function dayAfter(date) {
  const noon = instantAt(date, 12)
  return noon ? dayKey(new Date(noon.getTime() + 24 * 60 * 60 * 1000)) : ''
}

// The year at the studio, since the year turns over earlier for readers east of Texas.
export function studioYear() {
  return Number(dayKey().slice(0, 4))
}
