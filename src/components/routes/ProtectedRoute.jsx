import { useEffect } from 'react'
import { useLocation } from '@/hooks/routes/useLocation'
import { useAuth } from '../../hooks/auth/useAuth'
import { roleLandingPath } from '../../utils/auth/RoleUtility'

// Leave `allow` out to let in any signed-in user.
export default function ProtectedRoute({ children, allow, redirectTo = '/login', fallback }) {
  const { user, role, loading, profileLoading } = useAuth()
  const { pathname, navigate } = useLocation()

  const authReady = !loading && (!user || !profileLoading)
  const allowed = allow ? user && role && allow.includes(role) : Boolean(user)
  const shouldRedirectUnauthed = authReady && !user
  const shouldBounceByRole = authReady && user && allow && role && !allow.includes(role)

  useEffect(() => {
    if (shouldRedirectUnauthed) {
      const next =
        pathname && pathname !== redirectTo ? `?next=${encodeURIComponent(pathname)}` : ''
      navigate(`${redirectTo}${next}`, { replace: true })
    } else if (shouldBounceByRole) {
      navigate(roleLandingPath(role), { replace: true })
    }
  }, [shouldRedirectUnauthed, shouldBounceByRole, navigate, pathname, redirectTo, role])

  if (!authReady || shouldRedirectUnauthed || shouldBounceByRole || !allowed) {
    return (
      fallback ?? (
        <div className="grid min-h-dvh place-items-center bg-df-bg text-sm text-df-text-faint">
          Loading…
        </div>
      )
    )
  }

  return children
}
