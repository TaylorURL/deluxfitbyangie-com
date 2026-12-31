// Sorted keys, because the database returns the keys of a JSON column in its own order.
const canonical = (value: unknown): string =>
  JSON.stringify(value ?? null, (_key, entry) =>
    entry && typeof entry === 'object' && !Array.isArray(entry)
      ? Object.fromEntries(Object.entries(entry).sort(([a], [b]) => (a < b ? -1 : 1)))
      : entry
  )

/** Whether both rows hold the same value in every one of `columns`. */
export function sameColumns(
  a: Record<string, unknown>,
  b: Record<string, unknown>,
  columns: string[]
): boolean {
  return columns.every(column => canonical(a[column]) === canonical(b[column]))
}
