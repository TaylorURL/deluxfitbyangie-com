import { lazy, Suspense } from 'react'
import ProtectedRoute from '@/components/routing/ProtectedRoute'
import { useContent } from '@/hooks/language/useContent'
import PortalShell from './parts/PortalShell'
import PortalDashboardView from './PortalDashboardView'

/**
 * The filled-in account, on the development server alone. The check is a
 * build-time constant, so the fixture and this branch are compiled out of the
 * production bundle rather than gated at run time.
 */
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
