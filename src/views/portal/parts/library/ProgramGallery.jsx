import { useSignedCovers } from '@/hooks/portal/useSignedCovers'
import ProgramCover from '@/components/media/ProgramCover'
import { programSummary } from '@/utils/content/ProgramUtility'

export default function ProgramGallery({ programs, copy, onOpen }) {
  const covers = useSignedCovers(programs.map(program => program.coverPath))

  return (
    <ul className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
      {programs.map(program => (
        <li key={program.key}>
          <button
            type="button"
            onClick={() => onOpen(program.key)}
            className="group flex h-full w-full flex-col overflow-hidden rounded-df-lg bg-df-surface text-left shadow-df-md transition-shadow duration-df-base ease-df-out hover:shadow-df-lg focus-visible:shadow-df-ring focus-visible:outline-none"
          >
            <ProgramCover
              program={program}
              url={covers[program.coverPath]}
              sizes="(min-width: 1024px) 22rem, 50vw"
              className="transition-transform duration-df-base ease-df-out group-hover:scale-[1.03] motion-reduce:transform-none"
            />
            <span className="block p-4 sm:p-5">
              <span className="font-400 block break-words font-display text-lg uppercase leading-[1.1] tracking-[0.01em] text-df-text sm:text-[1.375rem]">
                {program.name ?? copy.resourcesGroup}
              </span>
              <span className="mt-2 block text-[13px] leading-snug text-df-text-muted">
                {programSummary(program, copy)}
              </span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  )
}
