import { ArrowRight, CalendarClock } from 'lucide-react'
import { Button } from '@deluxfit/ds'
import { useContent } from '@/hooks/language/useContent'
import { Link } from '@/components/routes/Link'
import { formatDateTime } from '@/utils/dates/DateTimeUtility'
import { daysUntil } from '@/utils/dates/DayUtility'
import CountUp from '@/components/reactbits/CountUp'

const SERVICE_LABEL = {
  single_session: 'Single Live Session',
  live_program: 'Live Training Program',
}

const formatSlot = iso =>
  formatDateTime(iso, {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })

// The next session is the only item in brand red, because its time is what clients open the
// portal to check.
export default function NextSessionTile({ nextSession, onNavigate }) {
  const { portal } = useContent()
  const copy = portal.hero

  return (
    <div className="df-grain relative flex flex-col overflow-hidden rounded-df-xl bg-df-accent bg-df-accent-gradient p-6 text-df-on-accent shadow-df-accent sm:p-8 lg:col-span-7">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-df-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.22),transparent)]"
      />
      <span
        aria-hidden="true"
        className="font-400 pointer-events-none absolute -bottom-6 -right-2 select-none font-display text-[9rem] leading-none tracking-[-0.03em] text-white opacity-[0.08]"
      >
        {nextSession ? String(daysUntil(nextSession.slot_start)).padStart(2, '0') : '00'}
      </span>

      <div className="relative flex items-start justify-between gap-3">
        <span className="inline-flex items-center gap-2 text-[11px] font-700 uppercase tracking-[0.18em] opacity-90">
          <CalendarClock aria-hidden="true" className="h-3.5 w-3.5" />
          {copy.nextSession}
        </span>
        {nextSession && (
          <span className="inline-flex h-6 items-center rounded-df-full bg-white/15 px-2.5 text-[10px] font-700 uppercase tracking-[0.14em] backdrop-blur-sm">
            {portal.bookings.status[nextSession.status] ?? nextSession.status}
          </span>
        )}
      </div>

      {nextSession ? (
        <div className="relative mt-8 flex-1">
          <p className="font-400 font-display text-[clamp(2rem,5vw,3.5rem)] uppercase leading-[0.9] tracking-[-0.02em]">
            {formatSlot(nextSession.slot_start)}
          </p>
          <p className="mt-4 text-[15px] font-500 opacity-90">
            {SERVICE_LABEL[nextSession.service] ?? nextSession.service}
            {nextSession.training_focus ? ` · ${nextSession.training_focus}` : ''}
          </p>
          <p className="mt-2 text-[13px] font-600 uppercase tabular-nums tracking-[0.12em] opacity-80">
            <CountUp to={daysUntil(nextSession.slot_start)} duration={0.8} /> {copy.daysAway}
          </p>
        </div>
      ) : (
        <p className="relative mt-8 flex-1 text-lg leading-relaxed opacity-90">{copy.noUpcoming}</p>
      )}

      <div className="relative mt-8 flex flex-wrap items-center gap-3">
        <Button
          asChild
          size="md"
          className="border-white/30 bg-white bg-none text-df-accent-deep shadow-none hover:bg-white/90 hover:bg-none hover:shadow-none"
        >
          <Link href="/single-session#book">
            {copy.book}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </Button>
        {nextSession && (
          <Button
            type="button"
            variant="ghost"
            size="md"
            className="text-white hover:bg-white/10 hover:text-white"
            onClick={() => onNavigate('bookings')}
          >
            {copy.allSessions}
          </Button>
        )}
      </div>
    </div>
  )
}
