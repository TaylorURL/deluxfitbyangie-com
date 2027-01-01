// Items with no program (a nutrition PDF, a single demo) share one folder, shown last.
export const STANDALONE_KEY = '~resources'

// Shown until the coach adds a cover.
const WORKOUT_PHOTOS = [
  '/brand/gym-barbell-squat.webp',
  '/brand/gym-dumbbell-deadlift.webp',
  '/brand/gym-battle-ropes.webp',
  '/brand/gym-lat-pulldown.webp',
  '/brand/studio-step-up-dumbbell.webp',
  '/brand/gym-back-squat-discipline.webp',
]
const OTHER_PHOTOS = ['/brand/studio-seated-portrait.webp', '/brand/studio-red-mat-seated.webp']

// An unnumbered week or day goes after the numbered ones.
const position = value => value ?? Number.MAX_SAFE_INTEGER

const byTrainingOrder = (a, b) =>
  position(a.week) - position(b.week) ||
  position(a.day) - position(b.day) ||
  (a.sort ?? 0) - (b.sort ?? 0)

const byProgramName = (a, b) => {
  if (a.name === null) return 1
  if (b.name === null) return -1
  return a.name.localeCompare(b.name)
}

/** The library as programs, each with its items in the order the training is followed. */
export function programsFrom(items) {
  const byName = new Map()
  for (const item of items) {
    const name = item.program || null
    if (!byName.has(name)) byName.set(name, [])
    byName.get(name).push(item)
  }

  const photosUsed = { workout: 0, other: 0 }
  return [...byName.entries()]
    .map(([name, group]) => ({ name, items: [...group].sort(byTrainingOrder) }))
    .sort(byProgramName)
    .map(({ name, items: ordered }) => {
      const isWorkout = ordered.some(item => item.category === 'workout')
      const kind = isWorkout ? 'workout' : 'other'
      const photos = isWorkout ? WORKOUT_PHOTOS : OTHER_PHOTOS
      const photo = photos[photosUsed[kind] % photos.length]
      photosUsed[kind] += 1
      return {
        key: name ?? STANDALONE_KEY,
        name,
        items: ordered,
        isWorkout: name !== null && ordered.every(item => item.category === 'workout'),
        weekCount: new Set(ordered.map(item => item.week).filter(week => week != null)).size,
        coverPath:
          name === null ? null : (ordered.find(item => item.thumbnail_url)?.thumbnail_url ?? null),
        photo,
      }
    })
}

/** A program's items split by week, keeping their order. */
export function weeksFrom(items) {
  const weeks = []
  for (const item of items) {
    const week = item.week ?? null
    const last = weeks[weeks.length - 1]
    if (last && last.week === week) last.items.push(item)
    else weeks.push({ week, items: [item] })
  }
  return weeks
}

/** "44 workouts · 11 weeks", in the words of `copy`. */
export function programSummary({ items, isWorkout, weekCount }, copy) {
  const [one, many] = isWorkout
    ? [copy.workoutOne, copy.workoutMany]
    : [copy.resourceOne, copy.resourceMany]
  const total = `${items.length} ${items.length === 1 ? one : many}`
  return weekCount > 1 ? `${total} · ${weekCount} ${copy.weekMany}` : total
}
