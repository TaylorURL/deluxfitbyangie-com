/** What to add to `current` and what to remove from it to get `wanted`. */
export function difference<T>(current: T[], wanted: T[]): { added: T[]; removed: T[] } {
  const have = new Set(current)
  const want = new Set(wanted)
  return {
    added: [...want].filter(entry => !have.has(entry)),
    removed: [...have].filter(entry => !want.has(entry)),
  }
}

export function sameEntries<T>(a: T[], b: T[]): boolean {
  const { added, removed } = difference(a, b)
  return added.length === 0 && removed.length === 0
}
