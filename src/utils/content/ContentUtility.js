import {
  ACCESS_LEVEL_OPTIONS,
  ACCESS_TONE,
  CATEGORY_OPTIONS,
  MEDIA_TYPE_OPTIONS,
} from '../../constants/content/ContentConstants'

export const accessTone = level => ACCESS_TONE[level] ?? 'neutral'

const labelFrom = (options, value) =>
  options.find(option => option.value === value)?.label ?? value ?? '—'

export const categoryLabel = value => labelFrom(CATEGORY_OPTIONS, value)
export const mediaTypeLabel = value => labelFrom(MEDIA_TYPE_OPTIONS, value)
export const accessLevelLabel = value => labelFrom(ACCESS_LEVEL_OPTIONS, value)

export const emptyDraft = () => ({
  id: null,
  title: '',
  description: '',
  category: 'workout',
  mediaType: 'video',
  accessLevel: 'coaching',
  sort: 0,
  url: '',
  program: '',
  week: '',
  day: '',
})

/** A content_item row as an editable draft. `previous` is that row, so a save can tell if it changed since. */
export const draftFromItem = item => ({
  id: item.id,
  previous: item,
  title: item.title ?? '',
  description: item.description ?? '',
  category: item.category ?? 'workout',
  mediaType: item.media_type ?? 'video',
  accessLevel: item.access_level ?? 'coaching',
  sort: Number.isFinite(item.sort) ? item.sort : 0,
  url: item.url ?? '',
  program: item.program ?? '',
  week: item.week ?? '',
  day: item.day ?? '',
})

// Training order: program, week, day, then the manual sort. Items with no program go last.
export const byProgramOrder = (a, b) => {
  const programA = a.program ?? ''
  const programB = b.program ?? ''
  if (programA !== programB) {
    if (!programA) return 1
    if (!programB) return -1
    return programA.localeCompare(programB)
  }
  const weekDiff = (a.week ?? 0) - (b.week ?? 0)
  if (weekDiff !== 0) return weekDiff
  const dayDiff = (a.day ?? 0) - (b.day ?? 0)
  if (dayDiff !== 0) return dayDiff
  return (a.sort ?? 0) - (b.sort ?? 0)
}
