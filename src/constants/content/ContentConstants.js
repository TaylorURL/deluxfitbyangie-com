import { BookOpen, FileText, PlayCircle } from 'lucide-react'

export const CATEGORY_OPTIONS = [
  { value: 'workout', label: 'Workout' },
  { value: 'nutrition', label: 'Nutrition' },
  { value: 'education', label: 'Education' },
]

export const MEDIA_TYPE_OPTIONS = [
  { value: 'video', label: 'Video' },
  { value: 'article', label: 'Article' },
  { value: 'pdf', label: 'PDF' },
]

export const ACCESS_LEVEL_OPTIONS = [
  { value: 'public', label: 'Public' },
  { value: 'membership', label: 'Membership' },
  { value: 'coaching', label: 'Coaching' },
]

export const MEDIA_ICON = { video: PlayCircle, article: BookOpen, pdf: FileText }

export const ACCESS_TONE = {
  public: 'positive',
  membership: 'accent',
  coaching: 'warning',
}
