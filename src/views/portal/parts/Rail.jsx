import { ArrowLeft, LogOut, ShieldCheck } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { MicroLabel, cn } from '@deluxfit/ds'
import { useContent } from '@/hooks/language/useContent'
import { useAuth } from '@/hooks/auth/useAuth'
import BrandLogo from '@/components/layout/BrandLogo'

const MotionDiv = motion.div

// The active marker is one element that slides between rows on a shared layout id.
export function Rail({ sections, activeId, onSelect, layoutId, label, displayName, entitlements }) {
  const { portal, brand, header } = useContent()
  const { user, isStaff, signOut } = useAuth()
  const prefersReducedMotion = useReducedMotion()
  const monogram = (displayName.trim()[0] || '·').toUpperCase()
  const level = entitlements.hasCoaching
    ? portal.overview.coachingStatus
    : entitlements.hasMembership
      ? portal.overview.membershipStatus
      : null

  return (
    <aside className="hidden lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col lg:border-r lg:border-df-border lg:bg-df-bg-elevated">
      <div className="flex h-[var(--df-header-height)] shrink-0 items-center border-b border-df-border px-6">
        <a
          href="/"
          aria-label={brand.fullName}
          className="inline-flex items-center gap-3 rounded-df-sm transition-opacity duration-df-fast ease-df-out hover:opacity-80"
        >
          <BrandLogo alt="" className="h-7" />
        </a>
        <span className="ml-3 inline-flex h-6 items-center rounded-df-full border border-df-border-strong px-2.5 text-[9px] font-700 uppercase tracking-[0.2em] text-df-text-faint">
          {portal.brandLockup}
        </span>
      </div>

      <nav aria-label={label} className="flex-1 overflow-y-auto px-4 py-6">
        <MicroLabel size="xs" tone="faint" className="mb-3 px-3">
          {portal.sectionsLabel}
        </MicroLabel>
        <ul className="flex flex-col gap-1">
          {sections.map(({ id, icon: Icon }) => {
            const active = activeId === id
            return (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => onSelect(id)}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'group relative isolate flex h-11 w-full items-center gap-3 rounded-df-sm px-3 text-left text-[13px] font-600 transition-colors duration-df-fast ease-df-out',
                    active ? 'text-df-text' : 'text-df-text-muted hover:text-df-text'
                  )}
                >
                  {active && (
                    <MotionDiv
                      aria-hidden="true"
                      layoutId={layoutId}
                      className="absolute inset-0 -z-10 overflow-hidden rounded-df-sm bg-df-surface-2 shadow-df-md"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: 'tween', duration: 0.2, ease: [0.22, 1, 0.36, 1] }
                      }
                    >
                      <span className="absolute inset-y-2 left-0 w-0.5 rounded-df-full bg-df-accent" />
                    </MotionDiv>
                  )}
                  <span
                    className={cn(
                      'flex h-7 w-7 shrink-0 items-center justify-center rounded-df-sm transition-colors duration-df-fast ease-df-out',
                      active
                        ? 'bg-df-accent-soft text-df-accent-bright'
                        : 'text-df-text-faint group-hover:text-df-text-muted'
                    )}
                  >
                    <Icon aria-hidden="true" className="h-4 w-4" />
                  </span>
                  {portal.nav[id]}
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="shrink-0 border-t border-df-border p-4">
        <div className="flex items-center gap-3 rounded-df-md bg-df-surface p-3 shadow-df-sm">
          <span
            aria-hidden="true"
            className="font-400 flex h-10 w-10 shrink-0 items-center justify-center rounded-df-full bg-df-accent bg-df-accent-gradient font-display text-lg leading-none text-df-on-accent"
          >
            {monogram}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-600 text-df-text">{displayName}</p>
            <p className="truncate text-[11px] font-600 uppercase tracking-[0.12em] text-df-text-faint">
              {level ?? portal.overview.inactive}
            </p>
          </div>
        </div>
        <div className="mt-3 flex flex-col gap-0.5">
          {isStaff && (
            <a
              href="/admin"
              className="flex h-10 items-center gap-3 rounded-df-sm px-3 text-[12px] font-600 text-df-accent-bright transition-colors duration-df-fast ease-df-out hover:bg-df-accent-softer"
            >
              <ShieldCheck aria-hidden="true" className="h-4 w-4" />
              {header.admin}
            </a>
          )}
          <a
            href="/"
            className="flex h-10 items-center gap-3 rounded-df-sm px-3 text-[12px] font-600 text-df-text-muted transition-colors duration-df-fast ease-df-out hover:bg-df-surface-2 hover:text-df-text"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            {portal.backToSite}
          </a>
          {user && (
            <button
              type="button"
              onClick={signOut}
              className="flex h-10 items-center gap-3 rounded-df-sm px-3 text-left text-[12px] font-600 text-df-text-muted transition-colors duration-df-fast ease-df-out hover:bg-df-surface-2 hover:text-df-text"
            >
              <LogOut aria-hidden="true" className="h-4 w-4" />
              {portal.auth.signOut}
            </button>
          )}
        </div>
      </div>
    </aside>
  )
}
