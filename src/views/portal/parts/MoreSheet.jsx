import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { MicroLabel, cn } from '@deluxfit/ds'
import { useContent } from '@/hooks/language/useContent'

/** The sections that don't fit in the bar, in a sheet that slides up from the same edge, within thumb reach. */
export function MoreSheet({ open, onClose, sections, activeId, onSelect }) {
  const { portal } = useContent()

  // Once opened, the sheet stays in the page so it is laid out before it moves.
  // `hidden` closes it after the slide-out.
  const [rendered, setRendered] = useState(open)
  if (open && !rendered) setRendered(true)

  useEffect(() => {
    if (!open) return undefined
    const onKey = event => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (typeof document === 'undefined') return null

  return createPortal(
    <div className="lg:hidden" hidden={!rendered}>
      <button
        type="button"
        aria-label={portal.close}
        tabIndex={open ? 0 : -1}
        onClick={onClose}
        className={cn(
          'fixed inset-0 z-overlay cursor-pointer bg-df-overlay [touch-action:manipulation]',
          'transition-opacity duration-df-base ease-df-out motion-reduce:transition-none',
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        )}
      />
      {/* A CSS transition, not the motion library: a throttled tab stops animation frames and
          would leave the sheet stuck halfway. */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={portal.moreLabel}
        className={cn(
          'fixed inset-x-0 bottom-0 z-modal rounded-t-df-2xl border-t border-df-border bg-df-bg-elevated px-4 pt-3',
          'transition-transform duration-df-slow ease-df-out motion-reduce:transition-none',
          open ? 'translate-y-0' : 'translate-y-full'
        )}
        style={{ paddingBottom: 'calc(env(safe-area-inset-bottom) + 1rem)' }}
        onTransitionEnd={event => {
          if (event.propertyName === 'transform' && !open) setRendered(false)
        }}
      >
        <span
          aria-hidden="true"
          className="mx-auto block h-1 w-10 rounded-df-full bg-df-surface-3"
        />
        <div className="mt-4 flex items-center justify-between">
          <MicroLabel>{portal.moreLabel}</MicroLabel>
          <button
            type="button"
            onClick={onClose}
            aria-label={portal.close}
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-df-sm text-df-text-muted transition-colors duration-df-fast ease-df-out [touch-action:manipulation] hover:bg-df-surface-2 hover:text-df-text active:bg-df-surface-3"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>
        <ul className="mt-2 flex max-h-[50dvh] flex-col overflow-y-auto overscroll-contain">
          {sections.map(({ id, icon: Icon }) => {
            const active = activeId === id
            return (
              <li key={id}>
                <button
                  type="button"
                  tabIndex={open ? 0 : -1}
                  onClick={() => {
                    onSelect(id)
                    onClose()
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'flex min-h-14 w-full cursor-pointer items-center gap-3 border-b border-df-border px-1 text-left text-[15px] font-600 transition-colors duration-df-fast ease-df-out [touch-action:manipulation] last:border-0 active:text-df-accent',
                    active ? 'text-df-accent-bright' : 'text-df-text hover:text-df-accent-bright'
                  )}
                >
                  <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-df-text-faint" />
                  {portal.nav[id]}
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </div>,
    document.body
  )
}
