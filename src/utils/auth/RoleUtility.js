/**
 * Where a signed-in user lands: staff go to /admin, clients to /portal. An
 * unknown or still-loading role goes to /portal, which shows an empty state
 * instead of the admin layout.
 */
export function roleLandingPath(role) {
  if (role === 'staff') return '/admin'
  return '/portal'
}

/**
 * Whether to follow `?next=` after sign-in or sign-up: only a path on this site
 * that the role can use, so a crafted link can't send a client to `/admin`.
 * `//host` starts with a slash but points elsewhere, so it is refused first.
 */
export function nextIsAllowedForRole(next, role) {
  if (typeof next !== 'string') return false
  if (!next.startsWith('/') || next.startsWith('//')) return false
  if (next.startsWith('/admin')) return role === 'staff'
  if (next.startsWith('/portal')) return role === 'client' || role === 'staff'
  return true
}
