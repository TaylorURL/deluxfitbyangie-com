import { ArrowLeft } from 'lucide-react'
import { Button, MicroLabel, PanelHeading } from '@deluxfit/ds'
import { programSummary, weeksFrom } from '@/utils/content/ProgramUtility'
import LibraryCard from './LibraryCard'

export default function ProgramWorkouts({ program, copy, coachingLabel, onBack }) {
  return (
    <section>
      <Button type="button" variant="ghost" size="sm" onClick={onBack} className="-ml-3 mb-4">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>{copy.allPrograms}</span>
      </Button>
      <PanelHeading
        title={program.name ?? copy.resourcesGroup}
        intro={programSummary(program, copy)}
      />
      <div className="flex flex-col gap-8">
        {weeksFrom(program.items).map(({ week, items }) => (
          <div key={week ?? 'no-week'}>
            {week != null && (
              <MicroLabel tone="accent" className="mb-3">
                {copy.weekLabel} {week}
              </MicroLabel>
            )}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {items.map(item => (
                <LibraryCard key={item.id} item={item} copy={copy} coachingLabel={coachingLabel} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
