/** Index an array of `{ id }` records into a Map keyed by id, for O(1) lookups. */
export const mapById = items => new Map((items ?? []).map(item => [item.id, item]))
