import { Badge, Card, MicroLabel } from '@deluxfit/ds'
import { useContent } from '@/i18n'
import { formatDateTime } from '@/utils/dates/DateTimeUtility'
import { EmptyState, PanelHeading } from '../../../../portal/panels/PanelPrimitives'

const SERVICE_LABEL = {
  single_session: 'Single Live Session',
  live_program: 'Live Training Program',
}

const STATUS_TONE = { confirmed: 'positive', pending: 'warning', canceled: 'neutral' }

const formatSlot = iso =>
  formatDateTime(iso, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })

export default function BookingsPanel({ bookings }) {
  const { portal } = useContent()
  const copy = portal.bookings
  const now = Date.now()
  const upcoming = bookings.filter(
    b => new Date(b.slot_start).getTime() >= now && b.status !== 'canceled'
  )
  const past = bookings.filter(
    b => new Date(b.slot_start).getTime() < now || b.status === 'canceled'
  )

  if (bookings.length === 0) {
    return (
      <section>
        <PanelHeading title={copy.title} />
        <EmptyState body={copy.empty} ctaLabel={copy.bookCta} ctaHref="/single-session#book" />
      </section>
    )
  }

  return (
    <section>
      <PanelHeading title={copy.title} />
      {[
        { label: copy.upcoming, rows: upcoming },
        { label: copy.past, rows: past },
      ]
        .filter(group => group.rows.length > 0)
        .map(group => (
          <div key={group.label} className="mb-8">
            <MicroLabel className="mb-4 inline-flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-6 bg-df-accent" />
              {group.label}
            </MicroLabel>
            <div className="flex flex-col gap-3">
              {group.rows.map(booking => (
                <Card
                  key={booking.id}
                  variant="surface"
                  className="flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="font-600 text-df-text">{formatSlot(booking.slot_start)}</p>
                    <p className="mt-1 text-sm text-df-text-muted">
                      {SERVICE_LABEL[booking.service] ?? booking.service}
                      {booking.training_focus ? ` · ${booking.training_focus}` : ''}
                    </p>
                  </div>
                  {/* The status came straight off the row before this, so a
                      Spanish reader was shown "confirmed" in lower case. */}
                  <Badge tone={STATUS_TONE[booking.status] ?? 'neutral'} variant="soft" size="sm">
                    {copy.status[booking.status] ?? booking.status}
                  </Badge>
                </Card>
              ))}
            </div>
          </div>
        ))}
    </section>
  )
}
