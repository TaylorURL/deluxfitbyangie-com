import { invokeOk } from '@/services/supabase/FunctionService'

// The browser never sets a role or creates a user itself; the `invite-user` function
// checks that the caller is staff first.
export async function inviteUser({ email, fullName, role }) {
  const data = await invokeOk(
    'invite-user',
    { email, fullName, role },
    'Could not send the invite.'
  )
  return data?.user
}
