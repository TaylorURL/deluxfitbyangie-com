// POST { standing, previous? } | { override } | { deleteOverride }, staff only. The only way the coach's hours change;
// anyone can read those tables, because visitors see open slots before signing in. `previous` is the week
// the editor loaded; a save over a newer one is refused.

import { corsHeaders, json } from '../_shared/utils/responses/CORSUtility.ts'
import { CONFLICT_MESSAGE } from '../_shared/services/rows/RowConflictService.ts'
import { difference, sameEntries } from '../_shared/utils/collections/DifferenceUtility.ts'
import { requireStaff, serviceClient } from '../_shared/services/auth/AuthService.ts'

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/

/** Sorted, de-duplicated whole hours in 0-23. Anything else is dropped. */
function cleanHours(value: unknown): number[] {
  if (!Array.isArray(value)) return []
  const hours = value
    .map(entry => Number(entry))
    .filter(hour => Number.isInteger(hour) && hour >= 0 && hour <= 23)
  return [...new Set(hours)].sort((a, b) => a - b)
}

type Slot = { weekday: number; hour: number }

const slotKey = ({ weekday, hour }: Slot) => `${weekday}:${hour}`

const slotFromKey = (key: string): Slot => {
  const [weekday, hour] = key.split(':').map(Number)
  return { weekday, hour }
}

/** Every open hour of a week keyed by weekday, 0 to 6, as `weekday:hour` keys. */
const weekKeys = (week: Record<string, unknown>): string[] =>
  Object.entries(week).flatMap(([weekday, hours]) =>
    cleanHours(hours).map(hour => slotKey({ weekday: Number(weekday), hour }))
  )

/** Makes `wanted` the whole standing week. Returns what went wrong, or null. */
async function saveWeek(
  supabase: ReturnType<typeof serviceClient>,
  wanted: string[],
  previous: string[] | null
): Promise<string | null> {
  const week = () => supabase.from('coach_availability')
  const read = () => week().select('weekday, hour')

  const before = await read()
  if (before.error) return before.error.message
  const current = before.data.map(slotKey)
  // Every hour must be as the editor loaded it or already as this save wants it, so a save that stopped
  // halfway can be sent again.
  if (previous) {
    const loaded = difference(previous, current)
    const left = difference(current, wanted)
    const clash =
      loaded.added.some(slot => left.removed.includes(slot)) ||
      loaded.removed.some(slot => left.added.includes(slot))
    if (clash) return CONFLICT_MESSAGE
  }

  // Only the difference is written, so a visitor never reads a week with its kept hours missing.
  const { added, removed } = difference(current, wanted)
  if (added.length) {
    const { error } = await week().insert(added.map(slotFromKey))
    if (error) return error.message
  }
  const removedSlots = removed.map(slotFromKey)
  for (const weekday of new Set(removedSlots.map(slot => slot.weekday))) {
    const hours = removedSlots.filter(slot => slot.weekday === weekday).map(slot => slot.hour)
    const { error } = await week().delete().eq('weekday', weekday).in('hour', hours)
    if (error) return error.message
  }

  // Two saves at once can leave a mix of both weeks, so the last one to finish checks the result.
  const after = await read()
  if (after.error) return after.error.message
  return sameEntries(after.data.map(slotKey), wanted) ? null : CONFLICT_MESSAGE
}

Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })
  if (req.method !== 'POST') return json({ ok: false, error: 'Method not allowed' }, 405)

  const supabase = serviceClient()
  const auth = await requireStaff(req, supabase)
  if (auth.error) return json({ ok: false, error: auth.error }, auth.status)

  let payload: {
    standing?: Record<string, unknown>
    previous?: Record<string, unknown>
    override?: { date?: string; closed?: boolean; hours?: unknown; note?: string }
    deleteOverride?: string
  }
  try {
    payload = await req.json()
  } catch {
    return json({ ok: false, error: 'Invalid JSON body' }, 400)
  }

  if (payload.deleteOverride) {
    if (!DATE_PATTERN.test(payload.deleteOverride)) {
      return json({ ok: false, error: 'Invalid date' }, 400)
    }
    const { error } = await supabase
      .from('coach_availability_overrides')
      .delete()
      .eq('override_date', payload.deleteOverride)
    if (error) return json({ ok: false, error: error.message }, 400)
    return json({ ok: true, deletedOverride: payload.deleteOverride }, 200)
  }

  if (payload.override) {
    const { date, closed, hours, note } = payload.override
    if (!date || !DATE_PATTERN.test(date)) {
      return json({ ok: false, error: 'Invalid date' }, 400)
    }
    const isClosed = Boolean(closed)
    const row = {
      override_date: date,
      closed: isClosed,
      // A closed day keeps no hours, so reopening it later doesn't bring back
      // hours set months ago.
      hours: isClosed ? [] : cleanHours(hours),
      note: note?.trim() || null,
    }
    if (!isClosed && row.hours.length === 0) {
      return json({ ok: false, error: 'An open day needs at least one hour' }, 400)
    }
    const { data, error } = await supabase
      .from('coach_availability_overrides')
      .upsert(row, { onConflict: 'override_date' })
      .select()
      .single()
    if (error) return json({ ok: false, error: error.message }, 400)
    return json({ ok: true, override: data }, 200)
  }

  if (payload.standing && typeof payload.standing === 'object') {
    for (const key of Object.keys(payload.standing)) {
      const weekday = Number(key)
      if (!Number.isInteger(weekday) || weekday < 0 || weekday > 6) {
        return json({ ok: false, error: `Invalid weekday: ${key}` }, 400)
      }
    }

    const wanted = weekKeys(payload.standing)
    const previous = payload.previous ? weekKeys(payload.previous) : null
    const weekError = await saveWeek(supabase, wanted, previous)
    if (weekError) return json({ ok: false, error: weekError }, 409)
    return json({ ok: true, standingHours: wanted.length }, 200)
  }

  return json({ ok: false, error: 'Nothing to update' }, 400)
})
