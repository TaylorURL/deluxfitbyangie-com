// POST a client's nutrition plan, staff only. `mealStructure` is an array of { meal, suggestion };
// `resources` is an array of { label, url }. `previous` is the row the editor loaded; a save over a newer
// one is refused.

import { corsHeaders, json } from '../_shared/utils/responses/CORSUtility.ts'
import { updateUnchanged } from '../_shared/services/rows/RowConflictService.ts'
import { requireStaff, serviceClient } from '../_shared/services/auth/AuthService.ts'

const toInt = (value: unknown): number | null => {
  if (value === null || value === undefined || value === '') return null
  const n = Number(value)
  return Number.isFinite(n) ? Math.round(n) : null
}

const toArray = (value: unknown): unknown[] => (Array.isArray(value) ? value : [])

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
    calorieTarget?: number
    proteinG?: number
    carbsG?: number
    fatG?: number
    mealStructure?: unknown
    resources?: unknown
    notes?: string
    status?: string
    delete?: boolean
    previous?: { updated_at?: string }
  }
  try {
    payload = await req.json()
  } catch {
    return json({ ok: false, error: 'Invalid JSON body' }, 400)
  }

  if (payload.delete) {
    if (!payload.id) return json({ ok: false, error: 'Missing id' }, 400)
    const { error } = await supabase.from('nutrition_plans').delete().eq('id', payload.id)
    if (error) return json({ ok: false, error: error.message }, 400)
    return json({ ok: true, deleted: payload.id }, 200)
  }

  if (!payload.userId) return json({ ok: false, error: 'Missing userId' }, 400)

  const row = {
    user_id: payload.userId,
    title: payload.title?.trim() || 'Nutrition guidance',
    calorie_target: toInt(payload.calorieTarget),
    protein_g: toInt(payload.proteinG),
    carbs_g: toInt(payload.carbsG),
    fat_g: toInt(payload.fatG),
    meal_structure: toArray(payload.mealStructure),
    resources: toArray(payload.resources),
    notes: payload.notes ?? null,
    status: payload.status === 'archived' ? 'archived' : 'active',
    updated_at: new Date().toISOString(),
  }

  if (payload.id) {
    const loadedAt = payload.previous?.updated_at
    const loaded = loadedAt ? { updated_at: loadedAt } : {}
    const saved = await updateUnchanged(supabase, 'nutrition_plans', payload.id, row, loaded)
    if (!saved.data) return json({ ok: false, error: saved.error }, saved.status)
    return json({ ok: true, plan: saved.data }, 200)
  }

  const { data, error } = await supabase.from('nutrition_plans').insert(row).select().single()
  if (error) return json({ ok: false, error: error.message }, 400)
  return json({ ok: true, plan: data }, 200)
})
