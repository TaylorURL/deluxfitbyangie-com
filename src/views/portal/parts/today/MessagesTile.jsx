import { MessageSquare } from 'lucide-react'
import { Card } from '@deluxfit/ds'
import { useContent } from '@/hooks/language/useContent'
import { formatDateTime } from '@/utils/dates/DateTimeUtility'
import TileLabel from './TileLabel'
import TileLink from './TileLink'

export default function MessagesTile({ lastMessage, hasCoaching, onNavigate }) {
  const { portal } = useContent()
  const copy = portal.hero

  return (
    <Card className="flex flex-col lg:col-span-5">
      <TileLabel icon={MessageSquare}>{copy.messagesTitle}</TileLabel>
      {hasCoaching ? (
        lastMessage ? (
          <div className="mt-5 flex flex-1 flex-col">
            <p className="text-[11px] font-700 uppercase tracking-[0.14em] text-df-text-faint">
              {lastMessage.sender === 'client' ? portal.messages.youName : copy.latestFromCoach}
              {' · '}
              {formatDateTime(lastMessage.created_at)}
            </p>
            <blockquote className="mt-3 line-clamp-4 font-accent text-lg italic leading-relaxed text-df-text">
              “{lastMessage.body}”
            </blockquote>
          </div>
        ) : (
          <p className="mt-5 flex-1 text-[15px] leading-relaxed text-df-text-muted">
            {copy.noMessages}
          </p>
        )
      ) : (
        <p className="mt-5 flex-1 text-[15px] leading-relaxed text-df-text-muted">
          {copy.messagesLocked}
        </p>
      )}
      {hasCoaching && (
        <TileLink onNavigate={onNavigate} view="messages">
          {copy.openMessages}
        </TileLink>
      )}
    </Card>
  )
}
