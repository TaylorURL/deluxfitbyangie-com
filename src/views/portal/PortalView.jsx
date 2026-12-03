import { lazy, Suspense } from 'react'
import ProtectedRoute from '@/components/routes/ProtectedRoute'
import { useContent } from '@/hooks/language/useContent'
import PortalShell from './parts/PortalShell'
import PortalDashboardView from './PortalDashboardView'

// `import.meta.env.DEV` is fixed at build time, so the sample data stays out of the
// production bundle.
const DemoDashboard = import.meta.env.DEV
  ? lazy(() =>
      import('../../constants/portal/DemoConstants').then(({ DEMO_DATA, DEMO_USER }) => ({
        default: () => <PortalDashboardView demo={{ data: DEMO_DATA, user: DEMO_USER }} />,
      }))
    )
  : null

const wantsDemo = () =>
  import.meta.env.DEV &&
  typeof window !== 'undefined' &&
  new URLSearchParams(window.location.search).get('demo') === '1'

export default function PortalView() {
  const { portal } = useContent()

  if (DemoDashboard && wantsDemo()) {
    return (
      <PortalShell>
        <Suspense fallback={null}>
          <DemoDashboard />
        </Suspense>
      </PortalShell>
    )
  }

  return (
    <ProtectedRoute
      fallback={
        <PortalShell>
          <p className="py-24 text-center text-sm text-df-text-faint">{portal.loading}</p>
        </PortalShell>
      }
    >
      <PortalShell>
        <PortalDashboardView />
      </PortalShell>
    </ProtectedRoute>
  )
}
