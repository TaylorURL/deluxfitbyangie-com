// POST { userId, body?, attachmentPath?, attachmentBucket? }, staff only. Coach attachments sit in
// the private `library-media` bucket (sent by `upload-media`); clients open them through `signed-url`.

import { corsHeaders, json } from '../_shared/utils/responses/CORSUtility.ts'
import { conversationIdFor } from '../_shared/services/conversations/ConversationService.ts'
import { requireStaff, serviceClient } from '../_shared/services/auth/AuthService.ts'

Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })
  if (req.method !== 'POST') return json({ ok: false, error: 'Method not allowed' }, 405)

  const supabase = serviceClient()
  const auth = await requireStaff(req, supabase)
  if (auth.error) return json({ ok: false, error: auth.error }, auth.status)

  let payload: {
    userId?: string
    body?: string
    attachmentPath?: string
    attachmentBucket?: string
  }
  try {
    payload = await req.json()
  } catch {
    return json({ ok: false, error: 'Invalid JSON body' }, 400)
  }

  const { userId, body, attachmentPath } = payload
  if (!userId) return json({ ok: false, error: 'Missing userId' }, 400)
  if (!body?.trim() && !attachmentPath) {
    return json({ ok: false, error: 'Message body or attachment required' }, 400)
  }
  const attachmentBucket =
    payload.attachmentBucket === 'library-media' ? 'library-media' : 'message-attachments'

  const conversation = await conversationIdFor(supabase, userId)
  if (conversation.error) return json({ ok: false, error: conversation.error }, 400)

  const { data: message, error } = await supabase
    .from('messages')
    .insert({
      conversation_id: conversation.id,
      sender: 'coach',
      body: body?.trim() || null,
      attachment_path: attachmentPath ?? null,
      attachment_bucket: attachmentBucket,
    })
    .select()
    .single()

  if (error) return json({ ok: false, error: error.message }, 400)
  return json({ ok: true, message }, 200)
})
