import { MoreHorizontal } from 'lucide-react'
import { cn } from '@deluxfit/ds'
import { useContent } from '@/hooks/language/useContent'
import { PHONE_PRIMARY } from '@/constants/portal/PortalNavConstants'

export function TabBar({ sections, activeId, onSelect, onMore, moreActive, label }) {
  const { portal } = useContent()
  const primary = sections.slice(0, PHONE_PRIMARY)

  return (
    <nav
      aria-label={label}
      className="fixed inset-x-0 bottom-0 z-sticky border-t border-df-border bg-df-glass-fill [-webkit-backdrop-filter:blur(20px)] [backdrop-filter:blur(20px)] lg:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <ul className="mx-auto flex max-w-lg items-stretch">
        {primary.map(({ id, icon: Icon }) => {
          const active = activeId === id
          return (
            <li key={id} className="flex-1">
              <button
                type="button"
                onClick={() => onSelect(id)}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'flex h-df-tabbar w-full cursor-pointer flex-col items-center justify-center gap-1 px-1 text-[10px] font-700 uppercase tracking-[0.1em] transition-colors duration-df-fast ease-df-out [touch-action:manipulation] hover:text-df-text active:text-df-accent',
                  active ? 'text-df-accent-bright' : 'text-df-text-muted'
                )}
              >
                <span
                  className={cn(
                    'flex h-7 w-10 items-center justify-center rounded-df-full transition-colors duration-df-fast ease-df-out',
                    active && 'bg-df-accent-soft'
                  )}
                >
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <span className="max-w-full truncate">{portal.nav[id]}</span>
              </button>
            </li>
          )
        })}
        <li className="flex-1">
          <button
            type="button"
            onClick={onMore}
            aria-haspopup="dialog"
            className={cn(
              'flex h-df-tabbar w-full cursor-pointer flex-col items-center justify-center gap-1 px-1 text-[10px] font-700 uppercase tracking-[0.1em] transition-colors duration-df-fast ease-df-out [touch-action:manipulation] hover:text-df-text active:text-df-accent',
              moreActive ? 'text-df-accent-bright' : 'text-df-text-muted'
            )}
          >
            <span
              className={cn(
                'flex h-7 w-10 items-center justify-center rounded-df-full transition-colors duration-df-fast ease-df-out',
                moreActive && 'bg-df-accent-soft'
              )}
            >
              <MoreHorizontal aria-hidden="true" className="h-5 w-5" />
            </span>
            <span>{portal.more}</span>
          </button>
        </li>
      </ul>
    </nav>
  )
}
