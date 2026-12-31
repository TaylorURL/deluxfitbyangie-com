// POST a library item (fields in `payload` below), staff only. Set either `mediaPath`, a file in the
// private `library-media` bucket sent by `upload-media`, or `url`, an outside link. `previous` is the row
// the editor loaded; a save over a newer one is refused. An edit with neither keeps the stored file.

import { corsHeaders, json } from '../_shared/utils/responses/CORSUtility.ts'
import { CONFLICT_MESSAGE, updateUnchanged } from '../_shared/services/rows/RowConflictService.ts'
import { difference, sameEntries } from '../_shared/utils/collections/DifferenceUtility.ts'
import { requireStaff, serviceClient } from '../_shared/services/auth/AuthService.ts'

const CATEGORIES = ['workout', 'nutrition', 'education']
const MEDIA_TYPES = ['video', 'article', 'pdf']
const ACCESS_LEVELS = ['public', 'membership', 'coaching']

/** Makes `wanted` the item's whole list of clients. Returns what went wrong, or null. */
async function saveAssignments(
  supabase: ReturnType<typeof serviceClient>,
  contentId: string,
  wanted: string[]
): Promise<string | null> {
  const assignments = () => supabase.from('content_assignments')
  const read = () => assignments().select('user_id').eq('content_id', contentId)

  const before = await read()
  if (before.error) return before.error.message
  // Only the difference is written, so a client who keeps the item never loses it mid-save.
  const { added, removed } = difference(
    before.data.map(row => row.user_id),
    wanted
  )
  if (added.length) {
    const rows = added.map(userId => ({ content_id: contentId, user_id: userId }))
    const { error } = await assignments().insert(rows)
    if (error) return error.message
  }
  if (removed.length) {
    const { error } = await assignments()
      .delete()
      .eq('content_id', contentId)
      .in('user_id', removed)
    if (error) return error.message
  }

  // Two saves at once can leave a mix of both lists, so the last one to finish checks the result.
  const after = await read()
  if (after.error) return after.error.message
  const stored = after.data.map(row => row.user_id)
  return sameEntries(stored, wanted) ? null : CONFLICT_MESSAGE
}

Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })
  if (req.method !== 'POST') return json({ ok: false, error: 'Method not allowed' }, 405)

  const supabase = serviceClient()
  const auth = await requireStaff(req, supabase)
  if (auth.error) return json({ ok: false, error: auth.error }, auth.status)

  let payload: {
    id?: string
    title?: string
    description?: string
    category?: string
    mediaType?: string
    url?: string
    mediaPath?: string
    accessLevel?: string
    locale?: string
    sort?: number
    assignedUserIds?: string[]
    program?: string
    week?: number
    day?: number
    delete?: boolean
    previous?: Record<string, unknown>
  }
  try {
    payload = await req.json()
  } catch {
    return json({ ok: false, error: 'Invalid JSON body' }, 400)
  }

  if (payload.delete) {
    if (!payload.id) return json({ ok: false, error: 'Missing id' }, 400)
    // content_assignments cascade-delete via the FK.
    const { error } = await supabase.from('content_items').delete().eq('id', payload.id)
    if (error) return json({ ok: false, error: error.message }, 400)
    return json({ ok: true, deleted: payload.id }, 200)
  }

  if (!payload.title?.trim()) return json({ ok: false, error: 'Missing title' }, 400)
  if (!payload.category || !CATEGORIES.includes(payload.category)) {
    return json({ ok: false, error: 'Invalid category' }, 400)
  }
  if (!payload.mediaType || !MEDIA_TYPES.includes(payload.mediaType)) {
    return json({ ok: false, error: 'Invalid mediaType' }, 400)
  }
  const accessLevel = ACCESS_LEVELS.includes(payload.accessLevel ?? '')
    ? payload.accessLevel
    : 'coaching'

  // Program, week and day place an item inside a program. All three are
  // optional; an item without them is listed on its own.
  const toPosition = (value: unknown): number | null => {
    const n = Number(value)
    return Number.isInteger(n) && n > 0 ? n : null
  }

  const keepsFile = Boolean(payload.id) && !payload.mediaPath && !payload.url

  const row = {
    title: payload.title.trim(),
    description: payload.description ?? null,
    category: payload.category,
    media_type: payload.mediaType,
    url: payload.url ?? null,
    ...(keepsFile ? {} : { media_path: payload.mediaPath ?? null }),
    access_level: accessLevel,
    locale: payload.locale || 'en',
    sort: Number.isFinite(payload.sort) ? payload.sort : 0,
    program: payload.program?.trim() || null,
    week: toPosition(payload.week),
    day: toPosition(payload.day),
  }

  let item: Record<string, unknown>
  if (payload.id) {
    const { previous } = payload
    const loaded = previous && 'updated_at' in previous ? { updated_at: previous.updated_at } : {}
    const saved = await updateUnchanged(supabase, 'content_items', payload.id, row, loaded)
    if (!saved.data) return json({ ok: false, error: saved.error }, saved.status)
    item = saved.data
  } else {
    const { data, error } = await supabase.from('content_items').insert(row).select().single()
    if (error) return json({ ok: false, error: error.message }, 400)
    item = data
  }

  // Sync per-client assignments when the caller provides an explicit list.
  if (Array.isArray(payload.assignedUserIds)) {
    const wanted = payload.assignedUserIds.filter(Boolean)
    const assignError = await saveAssignments(supabase, item.id as string, wanted)
    if (assignError) return json({ ok: false, error: assignError }, 409)
  }

  return json({ ok: true, item }, 200)
})
