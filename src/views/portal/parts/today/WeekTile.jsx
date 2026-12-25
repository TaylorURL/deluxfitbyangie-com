import { CalendarClock } from 'lucide-react'
import { Card, cn } from '@deluxfit/ds'
import { useContent } from '@/hooks/language/useContent'
import { useLanguage } from '@/hooks/language/useLanguage'
import { weekDays } from '@/utils/dates/DayUtility'
import TileLabel from './TileLabel'

export default function WeekTile({ bookings, upcomingCount }) {
  const { portal } = useContent()
  const copy = portal.hero
  const { locale } = useLanguage()
  const week = weekDays(bookings, locale === 'es' ? 'es-ES' : 'en-US')

  return (
    <Card className="lg:col-span-12" padded={false}>
      <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-center gap-6">
          <TileLabel icon={CalendarClock}>{copy.thisWeek}</TileLabel>
          <span className="hidden text-[13px] text-df-text-muted sm:inline">
            {upcomingCount} {portal.bookings.upcoming.toLowerCase()}
          </span>
        </div>
        <ol className="grid grid-cols-7 gap-1.5 sm:w-auto sm:gap-2">
          {week.map(day => (
            <li
              key={day.key}
              aria-current={day.today ? 'date' : undefined}
              className={cn(
                'flex h-16 w-full flex-col items-center justify-center gap-1 rounded-df-md text-center transition-colors duration-df-fast ease-df-out sm:w-14',
                day.today
                  ? 'bg-df-accent bg-df-accent-gradient text-df-on-accent shadow-df-key'
                  : day.booked
                    ? 'bg-df-accent-soft text-df-text'
                    : 'bg-df-surface-2 text-df-text-muted',
                day.past && !day.today && 'opacity-60'
              )}
            >
              <span className="text-[10px] font-700 uppercase tracking-[0.12em]">{day.label}</span>
              <span className="font-400 font-display text-xl leading-none">{day.day}</span>
              <span
                aria-hidden="true"
                className={cn(
                  'h-1 w-1 rounded-df-full',
                  day.booked
                    ? day.today
                      ? 'bg-df-on-accent'
                      : 'bg-df-accent-bright'
                    : 'bg-transparent'
                )}
              />
              <span className="sr-only">{day.booked ? copy.bookedLabel : copy.restLabel}</span>
            </li>
          ))}
        </ol>
      </div>
    </Card>
  )
}
