import { ArrowRight, BookOpen, FileText, PlayCircle } from 'lucide-react'
import { Card } from '@deluxfit/ds'
import { useContent } from '@/hooks/language/useContent'
import TileLabel from './TileLabel'

const MEDIA_ICON = { video: PlayCircle, article: BookOpen, pdf: FileText }

export default function LibraryTile({ content, hasAccess, onNavigate }) {
  const { portal } = useContent()
  const copy = portal.hero
  const recentContent = content.slice(0, 3)

  return (
    <Card className="flex flex-col lg:col-span-12">
      <div className="flex items-center justify-between gap-3">
        <TileLabel icon={PlayCircle}>{copy.libraryTitle}</TileLabel>
        {hasAccess && (
          <button
            type="button"
            onClick={() => onNavigate('library')}
            className="inline-flex items-center gap-1.5 text-[12px] font-700 uppercase tracking-[0.12em] text-df-text-muted transition-colors duration-df-fast ease-df-out hover:text-df-accent-bright"
          >
            {copy.openLibrary}
            <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
      {hasAccess ? (
        recentContent.length > 0 ? (
          <ul className="mt-5 grid gap-3 sm:grid-cols-3">
            {recentContent.map(item => {
              const Icon = MEDIA_ICON[item.media_type] ?? PlayCircle
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate('library', item.program)}
                    className="group flex h-full w-full items-start gap-3 rounded-df-md bg-df-surface-2 p-4 text-left shadow-df-sm transition-shadow duration-df-base ease-df-out hover:shadow-df-md"
                  >
                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-df-full bg-df-accent-soft text-df-accent-bright transition-colors duration-df-fast ease-df-out group-hover:bg-df-accent group-hover:text-df-on-accent"
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-[14px] font-600 text-df-text">
                        {item.title}
                      </span>
                      {item.program && (
                        <span className="mt-0.5 block text-[12px] text-df-text-faint">
                          {item.program}
                          {item.week != null ? ` · ${portal.library.weekLabel} ${item.week}` : ''}
                        </span>
                      )}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        ) : (
          <p className="mt-5 text-[15px] leading-relaxed text-df-text-muted">
            {portal.library.empty}
          </p>
        )
      ) : (
        <p className="mt-5 text-[15px] leading-relaxed text-df-text-muted">{copy.libraryLocked}</p>
      )}
    </Card>
  )
}
