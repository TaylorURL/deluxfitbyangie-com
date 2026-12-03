import { useEffect, useRef, useState } from 'react'
import { Loader2, Paperclip, Send } from 'lucide-react'
import { Button, Textarea, cn } from '@deluxfit/ds'
import { useContent } from '@/i18n'
import { useAuth } from '@/hooks/auth/useAuth'
import { getSignedUrl, sendMessage, uploadAttachment } from '@/services/portal/PortalService'
import { FormError } from '@/components/forms/FormFeedback'
import { formatDateTime } from '@/utils/dates/DateTimeUtility'
import { EmptyState, PanelHeading } from '../../../../portal/panels/PanelPrimitives'

const isVideo = path => /\.(mp4|webm|mov)$/i.test(path || '')

/** Attachments live in a private bucket, so each one is signed when its
 *  message renders. Video plays in place; anything else gets a link. */
function Attachment({ message, label }) {
  const [url, setUrl] = useState(null)
  const path = message.attachment_path
  const bucket = message.attachment_bucket || 'message-attachments'

  useEffect(() => {
    let active = true
    getSignedUrl(bucket, path).then(resolved => {
      if (active) setUrl(resolved)
    })
    return () => {
      active = false
    }
  }, [bucket, path])

  if (!url) {
    return (
      <span className="mt-1 block text-xs opacity-80">
        <Paperclip className="mr-1 inline h-3 w-3" aria-hidden="true" />
        {path.split('/').pop()}
      </span>
    )
  }

  if (isVideo(path)) {
    return (
      <video
        controls
        src={url}
        width="320"
        height="180"
        className="mt-2 aspect-video w-full max-w-xs rounded-df-md bg-df-bg object-cover shadow-df-sm"
      />
    )
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-1 block text-xs underline opacity-80 hover:opacity-100"
    >
      <Paperclip className="mr-1 inline h-3 w-3" aria-hidden="true" />
      {label}
    </a>
  )
}

export default function MessagesPanel({ messages, entitlements, reloadMessages }) {
  const { portal } = useContent()
  const copy = portal.messages
  const { user } = useAuth()
  const fileInputRef = useRef(null)

  const [body, setBody] = useState('')
  const [file, setFile] = useState(null)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState(null)

  if (!entitlements.hasCoaching) {
    return (
      <section>
        <PanelHeading title={copy.title} />
        <EmptyState
          body={copy.gatedBody}
          ctaLabel={portal.plan.emptyCta}
          ctaHref="/online-coaching#apply"
        />
      </section>
    )
  }

  const handleSend = async event => {
    event.preventDefault()
    if (!body.trim() && !file) return
    setSending(true)
    setError(null)
    try {
      let attachmentPath
      if (file) attachmentPath = await uploadAttachment(user.id, file)
      await sendMessage({ body: body.trim(), attachmentPath })
      setBody('')
      setFile(null)
      await reloadMessages()
    } catch (sendError) {
      setError(sendError?.message || 'Could not send your message.')
    } finally {
      setSending(false)
    }
  }

  return (
    <section>
      <PanelHeading title={copy.title} intro={copy.intro} />

      <div className="flex max-h-[26rem] flex-col gap-3 overflow-y-auto rounded-df-md bg-df-bg p-5 shadow-df-sm">
        {messages.length === 0 ? (
          <p className="py-8 text-center text-sm text-df-text-faint">{copy.empty}</p>
        ) : (
          messages.map(message => {
            const fromClient = message.sender === 'client'
            return (
              <div
                key={message.id}
                className={cn('flex flex-col', fromClient ? 'items-end' : 'items-start')}
              >
                <div
                  className={cn(
                    'max-w-[80%] rounded-df-lg px-4 py-3 text-sm leading-relaxed',
                    fromClient
                      ? 'bg-df-accent text-df-on-accent'
                      : 'bg-df-surface-2 text-df-text shadow-df-sm'
                  )}
                >
                  {message.body}
                  {message.attachment_path && (
                    <Attachment message={message} label={copy.viewAttachment} />
                  )}
                </div>
                <span className="mt-1 text-[10px] uppercase tracking-[0.14em] text-df-text-faint">
                  {fromClient ? copy.youName : copy.coachName} ·{' '}
                  {formatDateTime(message.created_at)}
                </span>
              </div>
            )
          })
        )}
      </div>

      <form onSubmit={handleSend} className="mt-4 flex flex-col gap-3">
        <Textarea
          value={body}
          onChange={event => setBody(event.target.value)}
          placeholder={copy.placeholder}
          rows={3}
        />
        <div className="flex items-center gap-3">
          <input
            ref={fileInputRef}
            type="file"
            className="hidden"
            onChange={event => setFile(event.target.files?.[0] ?? null)}
          />
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => fileInputRef.current?.click()}
            aria-label={copy.attach}
          >
            <Paperclip className="h-4 w-4" aria-hidden="true" />
            {file ? file.name : copy.attach}
          </Button>
          <Button type="submit" size="sm" disabled={sending} className="ml-auto">
            {sending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                {copy.sending}
              </>
            ) : (
              <>
                {copy.send}
                <Send className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </Button>
        </div>
        <FormError className="mt-4" body={error} />
      </form>
    </section>
  )
}
