// Milliseconds in one day.
export const DAY = 86400000

/** How many whole days from now until the given moment, floored at zero. */
export const daysUntil = iso => {
  const ms = new Date(iso).getTime() - Date.now()
  return Math.max(0, Math.ceil(ms / DAY))
}

const startOfDay = date => {
  const copy = new Date(date)
  copy.setHours(0, 0, 0, 0)
  return copy
}

/** The seven days of this week, Monday first, each marked with whether a session is booked and whether it is today. */
export function weekDays(bookings, locale) {
  const today = startOfDay(new Date())
  const weekday = (today.getDay() + 6) % 7
  const monday = new Date(today.getTime() - weekday * DAY)
  const booked = new Set(
    bookings
      .filter(b => b.status !== 'canceled')
      .map(b => startOfDay(new Date(b.slot_start)).getTime())
  )
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(monday.getTime() + index * DAY)
    return {
      key: date.toISOString(),
      label: date.toLocaleDateString(locale, { weekday: 'short' }),
      day: date.getDate(),
      booked: booked.has(date.getTime()),
      today: date.getTime() === today.getTime(),
      past: date.getTime() < today.getTime(),
    }
  })
}
