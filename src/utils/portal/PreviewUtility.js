// Staff can read every library row, so without this the coach can't check what a member gets.
// It only narrows the coach's own view and never reads another client's rows.

export const PREVIEW_LEVELS = ['membership', 'coaching']

// Null when `?preview=` is missing or names something that is not a level.
export function readPreviewLevel(search) {
  const query = search ?? (typeof window === 'undefined' ? '' : window.location.search)
  const value = new URLSearchParams(query).get('preview')
  return PREVIEW_LEVELS.includes(value) ? value : null
}

// Passing null returns the portal to the coach's own view.
export function previewHref(level, { pathname, hash } = {}) {
  const path = pathname ?? (typeof window === 'undefined' ? '/portal' : window.location.pathname)
  const fragment = hash ?? (typeof window === 'undefined' ? '' : window.location.hash)
  const query = PREVIEW_LEVELS.includes(level) ? `?preview=${level}` : ''
  return `${path}${query}${fragment}`
}

// Coaching includes membership, the same rule `deriveEntitlements` applies to real rows.
export function previewEntitlements(level) {
  if (level === 'coaching') return { hasMembership: true, hasCoaching: true }
  if (level === 'membership') return { hasMembership: true, hasCoaching: false }
  return null
}

/** Which access levels a client on the previewed level can read. */
const READABLE = {
  membership: ['public', 'membership'],
  coaching: ['public', 'membership', 'coaching'],
}

// An item with no access level counts as coaching, the form's default, so an unlabelled row
// is previewed at its most restricted rather than shown to a member who would not see it.
export function previewContent(items, level) {
  const readable = READABLE[level]
  if (!readable) return items
  return items.filter(item => readable.includes(item.access_level ?? 'coaching'))
}
