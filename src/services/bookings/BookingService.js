import { supabase } from '@/services/supabase/SupabaseService'
import { dayAfter, dayKey, instantAt, weekdayOf, ZONE } from '@/utils/dates/TimeZoneUtility'

/**
 * Time slots are built in the browser from the coach's hours. Taken slots come
 * from the `booking_slots_taken` view (start times only, no personal data).
 * `create-booking` writes the booking, and a unique index in the database
 * rejects a double booking (409) even if the page showed the slot as free.
 */

/**
 * The default hours, used only when the saved schedule in `coach_availability`
 * can't be read, so the calendar still shows bookable times instead of a closed month.
 * Hours are in the studio's time zone: 6 means 6 AM at the studio.
 */
const FALLBACK_HOURS = {
  0: [], // Sunday — closed
  1: [6, 7, 8, 9, 16, 17, 18, 19],
  2: [6, 7, 8, 9, 16, 17, 18, 19],
  3: [6, 7, 8, 9, 16, 17, 18, 19],
  4: [6, 7, 8, 9, 16, 17, 18, 19],
  5: [6, 7, 8, 9, 16, 17],
  6: [8, 9, 10, 11], // Saturday — morning only
}

/** The shape the calendar reads: a standing week, plus dates that differ. */
const FALLBACK_SCHEDULE = { standing: FALLBACK_HOURS, overrides: {} }

/**
 * Read the coach's published hours: `coach_availability` is the normal week,
 * and `coach_availability_overrides` replaces the hours of one date (`closed`
 * empties it). Never throws: if the read fails it returns the default hours,
 * because a booking page with no slots looks like a closed business.
 *
 * @returns {Promise<{ standing: Record<number, number[]>,
 *   overrides: Record<string, { closed: boolean, hours: number[] }> }>}
 */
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

/** Number of days ahead (from today) that are open for booking. */
const BOOKING_WINDOW_DAYS = 28

/** Format a Date as the studio's `YYYY-MM-DD` key. */
export function toDateKey(date) {
  return dayKey(date)
}

/**
 * The bookable dates: today through the booking window, minus closed days.
 * Each date is set to midday, so a daylight saving change can't push it onto
 * the next or previous day.
 */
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

/**
 * The candidate slots for a given date as `{ start: Date, label: string }`.
 * Past times (for today) are excluded.
 */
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

/**
 * Fetch the set of taken slot-start ISO strings within a date range, so the UI
 * can disable them. Returns an empty set when the view is unreachable — the
 * partial unique index still enforces no double-booking on submit.
 *
 * @returns {Promise<Set<string>>} set of ISO timestamps already booked
 */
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

/**
 * @param {{ service: 'single_session'|'live_program', slotStart: Date,
 *   trainingFocus: string, fitnessGoal: string, guestName?: string,
 *   guestEmail?: string }} input
 * @returns {Promise<{ status: 'booked', booking: object }
 *   | { status: 'slot_taken' } | { status: 'unconfigured' }>}
 * @throws {Error} on unexpected transport/server failures
 */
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
