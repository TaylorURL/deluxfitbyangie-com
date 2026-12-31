import type { SupabaseClient } from 'jsr:@supabase/supabase-js@2'

// One upsert, not a read and then an insert: two first messages sent together would both find no
// conversation, and the second insert would be refused.
export async function conversationIdFor(
  supabase: SupabaseClient,
  userId: string
): Promise<{ id: string; error?: undefined } | { id?: undefined; error: string }> {
  const { data, error } = await supabase
    .from('conversations')
    .upsert({ user_id: userId }, { onConflict: 'user_id' })
    .select('id')
    .single()
  if (error || !data) return { error: error?.message ?? 'Failed to open the conversation' }
  return { id: data.id }
}
