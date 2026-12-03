import ProtectedRoute from '@/components/routing/ProtectedRoute'
import { ConfirmProvider } from '@/components/ui/ConfirmDialog'
import AdminShell from '../../admin/AdminShell'

export default function AdminApp() {
  return (
    <ProtectedRoute allow={['staff']}>
      <ConfirmProvider>
        <AdminShell />
      </ConfirmProvider>
    </ProtectedRoute>
  )
}
