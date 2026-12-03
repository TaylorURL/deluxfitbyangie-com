import SplitRail from '@taylorurl/split-rail'
import Header from './Header'
import Footer from './Footer'
import { useContent } from '@/hooks/language/useContent'

export default function SiteShell({ children }) {
  const { a11y } = useContent()

  return (
    <div className="flex min-h-dvh flex-col">
      {/* Hidden until focused. It skips the nine tab stops in the nav. */}
      <a
        href="#main"
        className="sr-only min-h-[44px] min-w-[44px] items-center justify-center rounded-df-sm bg-df-accent px-4 py-3 text-[12px] font-700 uppercase tracking-[0.16em] text-df-on-accent focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-modal focus:inline-flex"
      >
        {a11y.skipToContent}
      </a>
      <Header />
      {/* At least a screen tall, so the footer always starts below the fold.
          `flex-1` alone isn't enough, because on phones the footer is taller than
          the screen. */}
      <main id="main" tabIndex={-1} className="min-h-dvh flex-1 focus:outline-none">
        {children}
      </main>
      {/* Room under the footer for the phone's fixed bottom bar, as a margin so the
          rail stays the footer's last line. */}
      <Footer className="mb-[var(--df-tabbar-clearance)] lg:mb-0">
        <SplitRail version={__BUILD_VERSION__} />
      </Footer>
    </div>
  )
}
