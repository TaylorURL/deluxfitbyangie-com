import { Dumbbell, ShieldCheck } from 'lucide-react'
import { Badge, EmptyState } from '@deluxfit/ds'
import { useContent } from '@/hooks/language/useContent'
import FuelTile from './parts/today/FuelTile'
import LibraryTile from './parts/today/LibraryTile'
import MessagesTile from './parts/today/MessagesTile'
import NextSessionTile from './parts/today/NextSessionTile'
import PlanTile from './parts/today/PlanTile'
import WeekTile from './parts/today/WeekTile'
import WeightTile from './parts/today/WeightTile'

export default function TodayView({
  bookings,
  plans,
  nutrition,
  progress,
  messages,
  content,
  entitlements,
  profile,
  user,
  onNavigate,
}) {
  const { portal } = useContent()
  const copy = portal.hero
  const { hasCoaching, hasMembership } = entitlements

  const now = Date.now()
  const upcoming = bookings
    .filter(b => new Date(b.slot_start).getTime() >= now && b.status !== 'canceled')
    .sort((a, b) => new Date(a.slot_start).getTime() - new Date(b.slot_start).getTime())
  const nextSession = upcoming[0]

  const monthStart = new Date()
  monthStart.setDate(1)
  monthStart.setHours(0, 0, 0, 0)
  const entriesThisMonth = progress.filter(
    entry => new Date(`${entry.entry_date}T00:00:00`).getTime() >= monthStart.getTime()
  ).length

  const displayName = profile?.full_name?.trim().split(' ')[0] || user?.email || ''

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-400 font-display text-[clamp(2.5rem,7vw,4.5rem)] uppercase leading-[0.88] tracking-[-0.02em] text-df-text">
            {portal.overview.greeting}
            {displayName ? `, ${displayName}` : ''}
            <span className="text-df-accent-bright">.</span>
          </h2>
          <p className="mt-3 text-[15px] text-df-text-muted">{portal.overview.subtitle}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone={hasMembership ? 'positive' : 'neutral'} variant="soft" size="md">
            <ShieldCheck aria-hidden="true" className="h-3 w-3" />
            {portal.overview.membershipStatus}:{' '}
            {hasMembership ? portal.overview.active : portal.overview.inactive}
          </Badge>
          <Badge tone={hasCoaching ? 'accent' : 'neutral'} variant="soft" size="md">
            <Dumbbell aria-hidden="true" className="h-3 w-3" />
            {portal.overview.coachingStatus}:{' '}
            {hasCoaching ? portal.overview.active : portal.overview.inactive}
          </Badge>
        </div>
      </header>

      {!hasMembership && !hasCoaching && (
        <EmptyState
          body={portal.overview.noEntitlements}
          ctaLabel={portal.overview.explorePrograms}
          ctaHref="/#programs"
        />
      )}

      <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
        <NextSessionTile nextSession={nextSession} onNavigate={onNavigate} />

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:gap-5">
          <WeightTile progress={progress} onNavigate={onNavigate} />
          <FuelTile nutrition={nutrition} hasCoaching={hasCoaching} onNavigate={onNavigate} />
        </div>

        <WeekTile bookings={bookings} upcomingCount={upcoming.length} />
        <PlanTile plan={plans[0]} hasCoaching={hasCoaching} onNavigate={onNavigate} />
        <MessagesTile
          lastMessage={messages[messages.length - 1]}
          hasCoaching={hasCoaching}
          onNavigate={onNavigate}
        />
        <LibraryTile
          content={content}
          hasAccess={hasMembership || hasCoaching}
          onNavigate={onNavigate}
        />
      </div>

      <p className="text-[12px] text-df-text-faint">
        {entriesThisMonth} {copy.streak.toLowerCase()}
      </p>
    </div>
  )
}
