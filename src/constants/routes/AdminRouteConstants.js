import {
  LayoutDashboard,
  Users,
  ClipboardCheck,
  CalendarClock,
  CalendarRange,
  Library as LibraryIcon,
  ClipboardList,
  Apple,
  CreditCard,
  TicketPercent,
  ShieldCheck,
} from 'lucide-react'
import AdminDashboardView from '../../views/admin/AdminDashboardView'
import AdminClientsView from '../../views/admin/AdminClientsView'
import AdminReviewView from '../../views/admin/AdminReviewView'
import AdminBookingsView from '../../views/admin/AdminBookingsView'
import AdminAvailabilityView from '../../views/admin/AdminAvailabilityView'
import AdminContentView from '../../views/admin/AdminContentView'
import AdminPlansView from '../../views/admin/AdminPlansView'
import AdminNutritionView from '../../views/admin/AdminNutritionView'
import AdminMembershipsView from '../../views/admin/AdminMembershipsView'
import AdminPromoCodesView from '../../views/admin/AdminPromoCodesView'
import AdminStaffView from '../../views/admin/AdminStaffView'

/**
 * ADMIN_ROUTES — the role-gated backend nav. Each entry maps a sidebar item to
 * its management page under `/admin`. The shell renders the matching component
 * in the main slot and highlights the matching sidebar item.
 */
export const ADMIN_ROUTES = [
  {
    path: '/admin',
    label: 'Dashboard',
    icon: LayoutDashboard,
    component: AdminDashboardView,
    exact: true,
    description: 'Your business at a glance, with live metrics and quick jumps.',
  },
  {
    path: '/admin/clients',
    label: 'Clients',
    icon: Users,
    component: AdminClientsView,
    description: 'Browse, search, and manage every client in one hub.',
  },
  {
    path: '/admin/review',
    label: 'Monthly Review',
    icon: ClipboardCheck,
    component: AdminReviewView,
    description: 'Review progress, photos, and measurements per client.',
  },
  {
    path: '/admin/bookings',
    label: 'Bookings',
    icon: CalendarClock,
    component: AdminBookingsView,
    description: 'Confirm or cancel live sessions across all clients.',
  },
  {
    path: '/admin/availability',
    label: 'Availability',
    icon: CalendarRange,
    component: AdminAvailabilityView,
    description: 'Set the hours clients can book, and close the dates you are away.',
  },
  {
    path: '/admin/content',
    label: 'Content',
    icon: LibraryIcon,
    component: AdminContentView,
    description: 'Upload, gate, and assign the client content library.',
  },
  {
    path: '/admin/plans',
    label: 'Plans',
    icon: ClipboardList,
    component: AdminPlansView,
    description: 'Author personalized training programs per client.',
  },
  {
    path: '/admin/nutrition',
    label: 'Nutrition',
    icon: Apple,
    component: AdminNutritionView,
    description: 'Set macro targets, meals, and resources per client.',
  },
  {
    path: '/admin/memberships',
    label: 'Memberships',
    icon: CreditCard,
    component: AdminMembershipsView,
    description: 'Grant, update, and remove memberships and coaching.',
  },
  {
    path: '/admin/promo-codes',
    label: 'Promo Codes',
    icon: TicketPercent,
    component: AdminPromoCodesView,
    description: 'Make the codes clients enter at checkout, and switch them off.',
  },
  {
    path: '/admin/staff',
    label: 'Staff',
    icon: ShieldCheck,
    component: AdminStaffView,
    description: 'Invite teammates and view who has admin access.',
  },
]

/**
 * Match an admin sub-route against the current pathname. Exact entries (the
 * dashboard) only match an identical path; the rest match by prefix so future
 * detail pages (e.g. /admin/clients/:id) inherit the parent nav highlight.
 */
export function matchAdminRoute(pathname) {
  const normalized = (pathname || '/admin').replace(/\/+$/, '').toLowerCase() || '/admin'
  // Prefer the longest matching prefix so /admin/clients beats /admin.
  const sorted = [...ADMIN_ROUTES].sort((a, b) => b.path.length - a.path.length)
  for (const route of sorted) {
    if (route.exact) {
      if (normalized === route.path) return route
    } else if (normalized === route.path || normalized.startsWith(`${route.path}/`)) {
      return route
    }
  }
  return ADMIN_ROUTES[0]
}
