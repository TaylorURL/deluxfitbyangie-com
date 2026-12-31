// POST { body, attachmentPath? }, signed-in caller. Adds a client message to the caller's one
// conversation, creating it if needed.

import { createClient } from 'jsr:@supabase/supabase-js@2'
import { corsHeaders, json } from '../_shared/utils/responses/CORSUtility.ts'
import { conversationIdFor } from '../_shared/services/conversations/ConversationService.ts'

function isOwnPath(path: unknown, userId: string): boolean {
  if (typeof path !== 'string') return false
  const [folder, ...rest] = path.split('/')
  return folder === userId && rest.length > 0 && !rest.some(part => ['', '.', '..'].includes(part))
}

Deno.serve(async req => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }
  if (req.method !== 'POST') {
    return json({ ok: false, error: 'Method not allowed' }, 405)
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL')!
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
  const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false },
  })

  const authHeader = req.headers.get('Authorization')
  if (!authHeader?.startsWith('Bearer ')) {
    return json({ ok: false, error: 'Unauthorized' }, 401)
  }
  const jwt = authHeader.replace('Bearer ', '')
  const { data: userData, error: userError } = await supabase.auth.getUser(jwt)
  if (userError || !userData?.user) {
    return json({ ok: false, error: 'Unauthorized' }, 401)
  }
  const userId = userData.user.id

  let payload: { body?: string; attachmentPath?: string }
  try {
    payload = await req.json()
  } catch {
    return json({ ok: false, error: 'Invalid JSON body' }, 400)
  }

  const { body, attachmentPath } = payload
  if (!body && !attachmentPath) {
    return json({ ok: false, error: 'Message body or attachment required' }, 400)
  }

  // Files are uploaded to the sender's own `<user id>/` folder.
  if (attachmentPath && !isOwnPath(attachmentPath, userId)) {
    return json({ ok: false, error: 'Invalid attachment' }, 400)
  }

  const conversation = await conversationIdFor(supabase, userId)
  if (conversation.error) return json({ ok: false, error: conversation.error }, 400)

  const { data: message, error: msgError } = await supabase
    .from('messages')
    .insert({
      conversation_id: conversation.id,
      sender: 'client',
      body: body ?? null,
      attachment_path: attachmentPath ?? null,
    })
    .select()
    .single()

  if (msgError) {
    return json({ ok: false, error: msgError.message }, 400)
  }

  return json({ ok: true, message }, 200)
})
