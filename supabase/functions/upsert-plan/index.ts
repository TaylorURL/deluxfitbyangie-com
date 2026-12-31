// POST { id?, previous?, userId, title, summary?, status?, content?, delete? }, staff only. `content` is any
// JSON, such as { weeks: [...] }. `previous` is the row the editor loaded; a save over a newer one is refused.

import { corsHeaders, json } from '../_shared/utils/responses/CORSUtility.ts'
import { refusalByContent, updateUnchanged } from '../_shared/services/rows/RowConflictService.ts'
import { requireStaff, serviceClient } from '../_shared/services/auth/AuthService.ts'

Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })
  if (req.method !== 'POST') return json({ ok: false, error: 'Method not allowed' }, 405)

  const supabase = serviceClient()
  const auth = await requireStaff(req, supabase)
  if (auth.error) return json({ ok: false, error: auth.error }, auth.status)

  let payload: {
    id?: string
    userId?: string
    title?: string
    summary?: string
    status?: string
    content?: unknown
    previous?: Record<string, unknown>
    delete?: boolean
  }
  try {
    payload = await req.json()
  } catch {
    return json({ ok: false, error: 'Invalid JSON body' }, 400)
  }

  if (payload.delete) {
    if (!payload.id) return json({ ok: false, error: 'Missing id' }, 400)
    const { error } = await supabase.from('plans').delete().eq('id', payload.id)
    if (error) return json({ ok: false, error: error.message }, 400)
    return json({ ok: true, deleted: payload.id }, 200)
  }

  if (!payload.userId) return json({ ok: false, error: 'Missing userId' }, 400)
  if (!payload.title?.trim()) return json({ ok: false, error: 'Missing title' }, 400)

  const row = {
    user_id: payload.userId,
    title: payload.title.trim(),
    summary: payload.summary ?? null,
    status: payload.status ?? 'active',
    content: payload.content ?? {},
  }

  if (payload.id) {
    const { id, previous } = payload
    const refusal = previous && (await refusalByContent(supabase, 'plans', id, row, previous))
    if (refusal) return json({ ok: false, error: refusal.error }, refusal.status)
    // `summary` and `content` are too long for a filter, so a save that lands between the check above and
    // this update is caught only when it changed the title or the status.
    const loaded =
      previous && 'title' in previous && 'status' in previous
        ? { title: previous.title, status: previous.status }
        : {}
    const saved = await updateUnchanged(supabase, 'plans', id, row, loaded)
    if (!saved.data) return json({ ok: false, error: saved.error }, saved.status)
    return json({ ok: true, plan: saved.data }, 200)
  }

  const { data, error } = await supabase.from('plans').insert(row).select().single()
  if (error) return json({ ok: false, error: error.message }, 400)
  return json({ ok: true, plan: data }, 200)
})
