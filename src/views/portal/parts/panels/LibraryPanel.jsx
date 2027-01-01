import { useState } from 'react'
import { EmptyState, PanelHeading, SegmentedControl } from '@deluxfit/ds'
import { useContent } from '@/hooks/language/useContent'
import { programsFrom } from '@/utils/content/ProgramUtility'
import ProgramGallery from '../library/ProgramGallery'
import ProgramWorkouts from '../library/ProgramWorkouts'

// The database already limits rows to what the user paid for. With no plan at all, the upgrade
// offer shows instead of an empty grid. `detail` is the open program, from the URL.
export default function LibraryPanel({ content, entitlements, detail, onNavigate }) {
  const { portal } = useContent()
  const copy = portal.library
  const [category, setCategory] = useState('all')

  if (!entitlements.hasMembership && !entitlements.hasCoaching) {
    return (
      <section>
        <PanelHeading title={copy.title} />
        <EmptyState
          title={copy.gatedTitle}
          body={copy.gatedBody}
          ctaLabel={copy.gatedCta}
          ctaHref="/membership"
        />
      </section>
    )
  }

  const programs = programsFrom(content)
  const open = programs.find(program => program.key === detail)
  if (open) {
    return (
      <ProgramWorkouts
        program={open}
        copy={copy}
        coachingLabel={portal.overview.coachingStatus}
        onBack={() => onNavigate('library')}
      />
    )
  }

  const filters = [
    { id: 'all', label: copy.categoryAll },
    { id: 'workout', label: copy.categoryWorkout },
    { id: 'nutrition', label: copy.categoryNutrition },
    { id: 'education', label: copy.categoryEducation },
  ]
  const visible =
    category === 'all'
      ? programs
      : programs.filter(program => program.items.some(item => item.category === category))

  return (
    <section>
      <PanelHeading title={copy.title} intro={copy.intro} />

      <SegmentedControl
        className="mb-6 sm:w-auto"
        label={copy.title}
        value={category}
        onChange={setCategory}
        options={filters.map(filter => ({ value: filter.id, label: filter.label }))}
      />

      {visible.length === 0 ? (
        <EmptyState body={copy.empty} />
      ) : (
        <ProgramGallery programs={visible} copy={copy} onOpen={key => onNavigate('library', key)} />
      )}
    </section>
  )
}
