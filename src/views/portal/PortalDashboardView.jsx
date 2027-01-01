import { useCallback, useEffect, useState } from 'react'
import {
  Apple,
  ArrowRight,
  CalendarClock,
  ClipboardList,
  LayoutDashboard,
  Library as LibraryIcon,
  LineChart,
  MessageSquare,
  Plus,
} from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { Button, Skeleton } from '@deluxfit/ds'
import { useContent } from '@/hooks/language/useContent'
import { useLanguage } from '@/hooks/language/useLanguage'
import { Link } from '@/components/routes/Link'
import { useAuth } from '@/hooks/auth/useAuth'
import { usePortalData } from '../../hooks/portal/usePortalData'
import { MoreSheet } from './parts/MoreSheet'
import { PHONE_PRIMARY } from '@/constants/portal/PortalNavConstants'
import { Rail } from './parts/Rail'
import { TabBar } from './parts/TabBar'
import PortalIdentity from './parts/PortalIdentity'
import PortalPreviewBar from './parts/PortalPreviewBar'
import { previewHref, readPreviewLevel } from '../../utils/portal/PreviewUtility'
import TodayPanel from './parts/panels/TodayPanel'
import PlanPanel from './parts/panels/PlanPanel'
import ProgressPanel from './parts/panels/ProgressPanel'
import BookingsPanel from './parts/panels/BookingsPanel'
import MessagesPanel from './parts/panels/MessagesPanel'
import LibraryPanel from './parts/panels/LibraryPanel'
import NutritionPanel from './parts/panels/NutritionPanel'

const MotionDiv = motion.div

// In the order of daily use. The first four go in the phone's bottom bar.
const SECTIONS = [
  { id: 'overview', icon: LayoutDashboard, Panel: TodayPanel },
  { id: 'plan', icon: ClipboardList, Panel: PlanPanel },
  { id: 'progress', icon: LineChart, Panel: ProgressPanel },
  { id: 'messages', icon: MessageSquare, Panel: MessagesPanel },
  { id: 'nutrition', icon: Apple, Panel: NutritionPanel },
  { id: 'bookings', icon: CalendarClock, Panel: BookingsPanel },
  { id: 'library', icon: LibraryIcon, Panel: LibraryPanel },
]

const DEFAULT_ID = SECTIONS[0].id
const isKnown = id => SECTIONS.some(section => section.id === id)

// `#library` opens a section and `#library/<program>` opens something inside it, so links work and
// the back button steps through what was visited.
function readHash() {
  if (typeof window === 'undefined') return { id: DEFAULT_ID, detail: null }
  const [id, encoded] = window.location.hash.replace('#', '').split('/')
  if (!isKnown(id)) return { id: DEFAULT_ID, detail: null }
  try {
    return { id, detail: encoded ? decodeURIComponent(encoded) : null }
  } catch {
    return { id, detail: null }
  }
}

/** A placeholder laid out like the greeting and first row of tiles, so the page doesn't jump on load. */
function PortalLoadingSkeleton({ label }) {
  return (
    <div role="status" aria-live="polite">
      <span className="sr-only">{label}</span>
      <Skeleton className="h-12 w-72" />
      <div className="mt-3 flex gap-2">
        <Skeleton className="h-6 w-32" radius="full" />
        <Skeleton className="h-6 w-28" radius="full" />
      </div>
      <div className="mt-8 grid gap-4 lg:grid-cols-12">
        <Skeleton className="h-72 lg:col-span-7" radius="lg" />
        <Skeleton className="h-72 lg:col-span-5" radius="lg" />
        <Skeleton className="h-28 lg:col-span-12" radius="lg" />
      </div>
    </div>
  )
}

// Book and log are the two most common actions, so they stay in reach on every section.
function Topbar({ section, onNavigate, dateLabel }) {
  const { portal } = useContent()
  const copy = portal.hero
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-df-border pb-5">
      <div className="flex min-w-0 items-center gap-3">
        <span className="text-[11px] font-700 uppercase tracking-[0.2em] text-df-text-faint">
          {portal.nav[section]}
        </span>
        <span aria-hidden="true" className="h-1 w-1 rounded-df-full bg-df-accent" />
        <span className="text-[13px] font-500 text-df-text-muted">{dateLabel}</span>
      </div>
      <div className="hidden items-center gap-2 sm:flex">
        <Button type="button" variant="secondary" size="sm" onClick={() => onNavigate('progress')}>
          <Plus aria-hidden="true" className="h-4 w-4" />
          {copy.logEntry}
        </Button>
        <Button asChild size="sm">
          <Link href="/single-session#book">
            {copy.book}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  )
}

// `demo` is `{ data, user }`, the sample account the dev server shows instead of a signed-in one.
export default function PortalDashboardView({ demo }) {
  const { portal } = useContent()
  const { locale } = useLanguage()
  const auth = useAuth()
  const user = demo?.user ?? auth.user
  const isStaff = demo ? false : auth.isStaff
  const [previewLevel, setPreviewLevel] = useState(readPreviewLevel)
  const live = usePortalData({ previewLevel })
  const data = demo?.data ?? live
  const prefersReducedMotion = useReducedMotion()
  const [{ id: activeId, detail }, setActive] = useState(readHash)
  const [moreOpen, setMoreOpen] = useState(false)

  // The URL hash decides the section, so the browser's back and forward buttons
  // move between panels instead of leaving the portal.
  useEffect(() => {
    const onHashChange = () => {
      setActive(readHash())
      // Close the sheet when back changes the section.
      setMoreOpen(false)
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  // The previewed level is kept in the URL, so back leaves the preview and the
  // URL reopens on the same level.
  useEffect(() => {
    const onPopState = () => setPreviewLevel(readPreviewLevel())
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const selectPreview = useCallback(level => {
    setPreviewLevel(level)
    window.history.pushState(null, '', previewHref(level))
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  const select = useCallback((id, nextDetail = null) => {
    if (!isKnown(id)) return
    setActive({ id, detail: nextDetail })
    const hash = nextDetail ? `${id}/${encodeURIComponent(nextDetail)}` : id
    window.history.pushState(null, '', `${window.location.search}#${hash}`)
    // Scroll to the top, or a new panel would open partway down.
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  const active = SECTIONS.find(section => section.id === activeId) ?? SECTIONS[0]
  const Panel = active.Panel
  const overflow = SECTIONS.slice(PHONE_PRIMARY)

  const sharedProps = {
    user,
    profile: data.profile,
    entitlements: data.entitlements,
    plans: data.plans,
    progress: data.progress,
    nutrition: data.nutrition,
    nutritionError: data.nutritionError,
    bookings: data.bookings,
    messages: data.messages,
    content: data.content,
    detail,
    reloadProgress: data.reloadProgress,
    reloadMessages: data.reloadMessages,
    onNavigate: select,
  }

  const displayName = data.profile?.full_name || user?.email || ''
  const dateLabel = new Date().toLocaleDateString(locale === 'es' ? 'es-ES' : 'en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })

  return (
    <div className="lg:grid lg:min-h-dvh lg:grid-cols-[16.5rem_minmax(0,1fr)]">
      <Rail
        sections={SECTIONS}
        activeId={activeId}
        onSelect={select}
        layoutId="portal-rail-marker"
        label={portal.sectionsLabel}
        displayName={displayName}
        entitlements={data.entitlements}
      />

      {/* The tab bar is fixed to the bottom, so the page ends with padding of its
          height. A spacer element would still end up under the bar. */}
      <div className="relative isolate min-w-0 px-5 pb-[var(--df-tabbar-clearance)] pt-6 sm:px-8 lg:px-12 lg:pb-16 lg:pt-8">
        <div
          aria-hidden="true"
          className="df-grid pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(60%_40%_at_60%_0%,#000,transparent_85%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 right-[-10%] -z-10 h-[30rem] w-[30rem] rounded-df-full bg-[radial-gradient(closest-side,var(--df-accent-wash-soft),transparent)] blur-3xl"
        />

        <div className="mx-auto flex max-w-6xl flex-col gap-6">
          {data.loading ? (
            <PortalLoadingSkeleton label={portal.loading} />
          ) : (
            <>
              <PortalIdentity displayName={displayName} entitlements={data.entitlements} />
              <Topbar section={activeId} onNavigate={select} dateLabel={dateLabel} />

              {isStaff && <PortalPreviewBar level={data.previewLevel} onChange={selectPreview} />}

              {/* Swap panels right away and animate the new one in. Waiting for an exit
                  animation would stall navigation in a throttled tab. */}
              <MotionDiv
                key={activeId}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                <Panel {...sharedProps} />
              </MotionDiv>
            </>
          )}
        </div>
      </div>

      <TabBar
        sections={SECTIONS}
        activeId={activeId}
        onSelect={select}
        onMore={() => setMoreOpen(true)}
        moreActive={overflow.some(section => section.id === activeId)}
        label={portal.sectionsLabel}
      />

      <MoreSheet
        open={moreOpen}
        onClose={() => setMoreOpen(false)}
        sections={overflow}
        activeId={activeId}
        onSelect={select}
      />
    </div>
  )
}
