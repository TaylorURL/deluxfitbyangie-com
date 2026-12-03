import { invokeOk } from '@/services/supabase/FunctionService'

/**
 * Invite a user through the staff-only `invite-user` edge function. The browser
 * never sets a role or creates a user itself; the function checks that the
 * caller is staff first.
 *
 * @param {object} payload
 * @param {string} payload.email
 * @param {string} [payload.fullName]
 * @param {'client' | 'staff'} payload.role
 * @returns {Promise<{ id?: string, email?: string, role: 'client' | 'staff' }>}
 */
export async function inviteUser({ email, fullName, role }) {
  const data = await invokeOk(
    'invite-user',
    { email, fullName, role },
    'Could not send the invite.'
  )
  return data?.user
}
