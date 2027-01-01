import { useState } from 'react'
import { ExternalLink, Loader2, PlayCircle } from 'lucide-react'
import { Badge, Button, Card, MicroLabel } from '@deluxfit/ds'
import { getSignedUrl } from '@/services/portal/PortalService'
import { MEDIA_ICON } from '@/constants/content/ContentConstants'

// Uploaded files are private, so they open through a short-lived signed URL.
export default function LibraryCard({ item, copy, coachingLabel }) {
  const [opening, setOpening] = useState(false)
  const Icon = MEDIA_ICON[item.media_type] ?? PlayCircle

  const handleOpen = async () => {
    setOpening(true)
    try {
      const url = await getSignedUrl('library-media', item.media_path)
      if (url) window.open(url, '_blank', 'noopener,noreferrer')
    } finally {
      setOpening(false)
    }
  }

  const inner = (
    <Card variant="surface" interactive={!!item.url} className="flex h-full flex-col">
      <div className="flex items-center justify-between">
        <span
          className="flex h-10 w-10 items-center justify-center rounded-df-lg bg-df-accent-soft text-df-accent-bright"
          aria-hidden="true"
        >
          <Icon className="h-5 w-5" />
        </span>
        {item.access_level === 'coaching' && (
          <Badge tone="accent" variant="outline" size="sm">
            {coachingLabel}
          </Badge>
        )}
      </div>
      {item.day != null && (
        <MicroLabel className="mt-4">
          {copy.dayLabel} {item.day}
        </MicroLabel>
      )}
      <h3 className="font-400 mt-2 font-display text-lg uppercase tracking-[0.01em] text-df-text">
        {item.title}
      </h3>
      {item.description && (
        <p className="mt-2 text-sm leading-relaxed text-df-text-muted">{item.description}</p>
      )}
      {!item.url && item.media_path && (
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleOpen}
          disabled={opening}
          className="mt-4 self-start"
        >
          {opening ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              {copy.opening}
            </>
          ) : (
            <>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              {copy.open}
            </>
          )}
        </Button>
      )}
    </Card>
  )

  if (item.url) {
    return (
      <a href={item.url} target="_blank" rel="noopener noreferrer" className="group block">
        {inner}
      </a>
    )
  }
  return inner
}
