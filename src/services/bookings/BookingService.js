import { supabase } from '@/services/supabase/SupabaseService'
import { dayAfter, dayKey, instantAt, weekdayOf, ZONE } from '@/utils/dates/TimeZoneUtility'

// The database rejects a double booking (409) even if the page showed the slot as free.

// Used only when the saved hours can't be read, so the calendar still shows open times.
// Hours are in the studio's time zone: 6 means 6 AM at the studio.
const FALLBACK_HOURS = {
  0: [],
  1: [6, 7, 8, 9, 16, 17, 18, 19],
  2: [6, 7, 8, 9, 16, 17, 18, 19],
  3: [6, 7, 8, 9, 16, 17, 18, 19],
  4: [6, 7, 8, 9, 16, 17, 18, 19],
  5: [6, 7, 8, 9, 16, 17],
  6: [8, 9, 10, 11],
}

const FALLBACK_SCHEDULE = { standing: FALLBACK_HOURS, overrides: {} }

// Never throws: if the read fails it returns the default hours, because a booking
// page with no open times looks like a closed business.
export async function fetchSchedule() {
  try {
    const [standingResult, overrideResult] = await Promise.all([
      supabase.from('coach_availability').select('weekday, hour'),
      supabase
        .from('coach_availability_overrides')
        .select('override_date, closed, hours')
        .gte('override_date', dayKey()),
    ])
    if (standingResult.error) throw standingResult.error

    const standing = { 0: [], 1: [], 2: [], 3: [], 4: [], 5: [], 6: [] }
    for (const row of standingResult.data ?? []) {
      if (standing[row.weekday]) standing[row.weekday].push(row.hour)
    }
    for (const day of Object.keys(standing)) standing[day].sort((a, b) => a - b)

    // An unreadable override list is not worth losing the standing week over.
    const overrides = {}
    for (const row of overrideResult.error ? [] : (overrideResult.data ?? [])) {
      overrides[row.override_date] = {
        closed: Boolean(row.closed),
        hours: [...(row.hours ?? [])].sort((a, b) => a - b),
      }
    }
    return { standing, overrides }
  } catch {
    return FALLBACK_SCHEDULE
  }
}

/** The hours open on one date: its override if it has one, else its weekday. */
function hoursFor(schedule, date) {
  const override = schedule?.overrides?.[dayKey(date)]
  if (override) return override.closed ? [] : override.hours
  return schedule?.standing?.[weekdayOf(date)] ?? []
}

const BOOKING_WINDOW_DAYS = 28

/** Format a Date as the studio's `YYYY-MM-DD` key. */
export function toDateKey(date) {
  return dayKey(date)
}

// Each date is set to midday, so a daylight saving change can't push it onto
// the next or previous day.
export function getBookableDates(schedule = FALLBACK_SCHEDULE) {
  const dates = []
  let key = dayKey()
  for (let offset = 0; offset <= BOOKING_WINDOW_DAYS; offset += 1) {
    const noon = instantAt(key, 12)
    if (hoursFor(schedule, noon).length > 0) dates.push(noon)
    key = dayAfter(key)
  }
  return dates
}

// Returns `{ start: Date, label: string }` for each hour still ahead on that date.
export function getCandidateSlots(date, schedule = FALLBACK_SCHEDULE) {
  const key = dayKey(date)
  const hours = hoursFor(schedule, date)
  const now = Date.now()
  return hours
    .map(hour => instantAt(key, hour))
    .filter(start => start && start.getTime() > now)
    .map(start => ({
      start,
      label: start.toLocaleTimeString('en-US', {
        timeZone: ZONE,
        hour: 'numeric',
        minute: '2-digit',
      }),
    }))
}

// Returns the ISO start times already booked, or an empty set if the view can't be read;
// the database still blocks a double booking on submit.
export async function fetchTakenSlots(fromDate, toDate) {
  try {
    const { data, error } = await supabase
      .from('booking_slots_taken')
      .select('slot_start')
      .gte('slot_start', fromDate.toISOString())
      .lte('slot_start', toDate.toISOString())
    if (error) throw error
    return new Set((data ?? []).map(row => new Date(row.slot_start).toISOString()))
  } catch {
    return new Set()
  }
}

// Resolves to status 'booked', 'slot_taken' or 'unconfigured'; throws on any other failure.
export async function createBooking(input) {
  const { data, error } = await supabase.functions.invoke('create-booking', {
    body: {
      service: input.service,
      slotStart: input.slotStart.toISOString(),
      trainingFocus: input.trainingFocus,
      fitnessGoal: input.fitnessGoal,
      guestName: input.guestName,
      guestEmail: input.guestEmail,
    },
  })

  // supabase-js surfaces non-2xx as an error; inspect for the 409 conflict.
  if (error) {
    const context = error.context
    if (context?.status === 409) return { status: 'slot_taken' }
    // A 404 means the function is not there at all; report that instead of
    // failing hard, so the caller can say so rather than showing an error.
    if (context?.status === 404) return { status: 'unconfigured' }
    throw new Error(error.message || 'Booking failed.')
  }
  if (data?.ok === false && data?.code === 'slot_taken') return { status: 'slot_taken' }
  if (data?.ok) return { status: 'booked', booking: data.booking }
  throw new Error(data?.error || 'Booking failed.')
}
