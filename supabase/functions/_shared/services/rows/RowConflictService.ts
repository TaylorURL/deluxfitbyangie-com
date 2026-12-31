import type { SupabaseClient } from 'jsr:@supabase/supabase-js@2'
import { sameColumns } from '../../utils/collections/EqualityUtility.ts'

export const CONFLICT_MESSAGE =
  'This was changed after you opened it. Refresh the page, then make your change again.'

type Row = Record<string, unknown>
type Saved = { data: Row; error?: undefined } | { data?: undefined; error: string; status: number }

const conflict = { error: CONFLICT_MESSAGE, status: 409 }

// `updated_at` is when a save happened, not what it saved.
const contentColumns = (row: Row) => Object.keys(row).filter(column => column !== 'updated_at')

/**
 * Updates row `id` only while it still holds the values in `loaded`; the check is part of the update.
 * A row that already equals `row` counts as saved, so a save whose answer was lost can be sent again.
 */
export async function updateUnchanged(
  supabase: SupabaseClient,
  table: string,
  id: string,
  row: Row,
  loaded: Row
): Promise<Saved> {
  let update = supabase.from(table).update(row).eq('id', id)
  for (const [column, value] of Object.entries(loaded)) {
    update = value === null ? update.is(column, null) : update.eq(column, value)
  }
  const { data, error } = await update.select().maybeSingle()
  if (error) return { error: error.message, status: 400 }
  if (data) return { data }

  const stored = await supabase.from(table).select('*').eq('id', id).maybeSingle()
  if (stored.error) return { error: stored.error.message, status: 400 }
  if (!stored.data || !sameColumns(stored.data, row, contentColumns(row))) return conflict
  return { data: stored.data }
}

/** For a table with no `updated_at`: refuses when the stored row matches neither `previous` nor `row`. */
export async function refusalByContent(
  supabase: SupabaseClient,
  table: string,
  id: string,
  row: Row,
  previous: Row
): Promise<{ error: string; status: number } | null> {
  const { data, error } = await supabase.from(table).select('*').eq('id', id).maybeSingle()
  if (error) return { error: error.message, status: 400 }
  if (!data) return conflict
  const columns = contentColumns(row)
  if (sameColumns(data, row, columns)) return null
  const known = columns.filter(column => column in previous)
  return sameColumns(data, previous, known) ? null : conflict
}
