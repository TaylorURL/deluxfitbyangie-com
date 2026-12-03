import { useContext } from 'react'
import { AuthContext } from '@/context/auth/AuthContext'

/** Must be called inside <AuthProvider>. */
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>.')
  return ctx
}
