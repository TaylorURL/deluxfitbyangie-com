import ProtectedRoute from '@/components/routing/ProtectedRoute'
import { ConfirmProvider } from '@/context/confirmations/ConfirmContext'
import AdminShell from './parts/AdminShell'

export default function AdminView() {
  return (
    <ProtectedRoute allow={['staff']}>
      <ConfirmProvider>
        <AdminShell />
      </ConfirmProvider>
    </ProtectedRoute>
  )
}
