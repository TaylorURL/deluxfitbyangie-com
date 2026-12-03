import { supabase } from '@/services/supabase/SupabaseService'
import { invokeOk, resolveSignedUrl } from '@/services/supabase/FunctionService'

/**
 * Data calls for the client portal. Reads return `[]` or `null` instead of
 * throwing when a table is missing or unreachable, so the dashboard shows
 * empty states instead of crashing. Writes throw so the page can show an error.
 */

const safeSelect = async query => {
  try {
    const { data, error } = await query
    if (error) throw error
    return data ?? null
  } catch {
    return null
  }
}

/** The signed-in user's profile row. */
export const getProfile = userId =>
  safeSelect(supabase.from('profiles').select('*').eq('id', userId).maybeSingle())

/** Active/known entitlement rows (membership + coaching). */
export const getMemberships = userId =>
  safeSelect(supabase.from('memberships').select('*').eq('user_id', userId)).then(
    rows => rows ?? []
  )

/** Assigned personalized plans, newest first. */
export const getPlans = userId =>
  safeSelect(
    supabase
      .from('plans')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
  ).then(rows => rows ?? [])

/** Progress entries, newest first. */
export const getProgressEntries = userId =>
  safeSelect(
    supabase
      .from('progress_entries')
      .select('*')
      .eq('user_id', userId)
      .order('entry_date', { ascending: false })
  ).then(rows => rows ?? [])

/** The user's bookings, soonest first. */
export const getBookings = userId =>
  safeSelect(
    supabase
      .from('bookings')
      .select('*')
      .eq('user_id', userId)
      .order('slot_start', { ascending: true })
  ).then(rows => rows ?? [])

/** Messages in the user's conversation, oldest first. */
export const getMessages = async userId => {
  const conversation = await safeSelect(
    supabase.from('conversations').select('id').eq('user_id', userId).maybeSingle()
  )
  if (!conversation?.id) return []
  return safeSelect(
    supabase
      .from('messages')
      .select('*')
      .eq('conversation_id', conversation.id)
      .order('created_at', { ascending: true })
  ).then(rows => rows ?? [])
}

/**
 * Library items the user is entitled to or assigned (RLS does the filtering).
 * Not filtered by the site language: each file is uploaded once, in whatever
 * language the coach wrote it, so filtering by language would hide it.
 */
export const getContentItems = () =>
  safeSelect(supabase.from('content_items').select('*').order('sort', { ascending: true })).then(
    rows => rows ?? []
  )

/**
 * The client's active nutrition plan (newest first), returned as
 * `{ plan, error }`, so the panel can tell "nothing written yet" apart from a
 * read that failed.
 */
export const getNutritionPlan = async userId => {
  const { data, error } = await supabase
    .from('nutrition_plans')
    .select('*')
    .eq('user_id', userId)
    .eq('status', 'active')
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle()
  if (error) return { plan: null, error: error.message || 'Could not load.' }
  return { plan: data ?? null, error: null }
}

/** Insert a progress entry via the `log-progress` edge function. */
export async function logProgress(entry) {
  const data = await invokeOk('log-progress', entry, 'Could not save your entry.')
  return data?.entry
}

/** Send a message to the coach through the `send-message` edge function. */
export async function sendMessage({ body, attachmentPath }) {
  const data = await invokeOk(
    'send-message',
    { body, attachmentPath },
    'Could not send your message.'
  )
  return data?.message
}

/**
 * Upload a message attachment to storage and return its path. Best-effort:
 * throws on failure so the caller can fall back to a text-only message.
 */
export async function uploadAttachment(userId, file) {
  const path = `${userId}/${Date.now()}-${file.name}`
  const { error } = await supabase.storage.from('message-attachments').upload(path, file)
  if (error) throw new Error(error.message || 'Upload failed.')
  return path
}

/** Upload a progress photo to the client's own folder and return its path. */
export async function uploadProgressPhoto(userId, file) {
  const path = `${userId}/${Date.now()}-${file.name}`
  const { error } = await supabase.storage.from('progress-photos').upload(path, file)
  if (error) throw new Error(error.message || 'Photo upload failed.')
  return path
}

/** Resolve a short-lived signed URL for a private storage object (shared broker with the admin panel). */
export const getSignedUrl = resolveSignedUrl

/**
 * Derive entitlement booleans from membership rows. Coaching implies access to
 * membership-level (general) content too.
 */
export function deriveEntitlements(memberships = []) {
  const active = memberships.filter(row => row.status === 'active')
  const hasCoaching = active.some(row => row.product === 'coaching')
  const hasMembership = hasCoaching || active.some(row => row.product === 'membership')
  return { hasMembership, hasCoaching }
}
