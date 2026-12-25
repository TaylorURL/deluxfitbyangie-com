import { ArrowRight } from 'lucide-react'

export default function TileLink({ onNavigate, view, children }) {
  return (
    <button
      type="button"
      onClick={() => onNavigate(view)}
      className="mt-auto inline-flex items-center gap-1.5 self-start rounded-df-xs pt-5 text-[12px] font-700 uppercase tracking-[0.12em] text-df-text-muted transition-colors duration-df-fast ease-df-out hover:text-df-accent-bright"
    >
      {children}
      <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
    </button>
  )
}
