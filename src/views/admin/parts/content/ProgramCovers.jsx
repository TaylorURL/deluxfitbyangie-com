import { useMemo, useState } from 'react'
import { ImagePlus, Loader2, Trash2 } from 'lucide-react'
import { Button, PanelHeading } from '@deluxfit/ds'
import { saveProgramCover, uploadMedia } from '@/services/admin/AdminService'
import ProgramCover from '@/components/media/ProgramCover'
import { FormError } from '@/components/forms/FormError'
import { useConfirm } from '@/hooks/confirmations/useConfirm'
import { useSignedCovers } from '@/hooks/portal/useSignedCovers'
import { removeCoverPrompt } from '@/constants/admin/ConfirmationConstants'
import { programsFrom } from '@/utils/content/ProgramUtility'
import { coverImageFrom } from '@/utils/images/CoverImageUtility'
import { SectionCard } from '../SectionCard'

// `locked` is set while an item is open in the form: a cover is stored on the program's items,
// so changing one would make that open item out of date.
export default function ProgramCovers({ items, locked, onSaved }) {
  const confirm = useConfirm()
  const [busyKey, setBusyKey] = useState(null)
  const [error, setError] = useState(null)
  const programs = useMemo(() => programsFrom(items).filter(program => program.name), [items])
  const covers = useSignedCovers(programs.map(program => program.coverPath))

  const save = async (program, coverPathFor) => {
    setBusyKey(program.key)
    setError(null)
    try {
      await saveProgramCover({ program: program.name, coverPath: await coverPathFor() })
      await onSaved()
    } catch (saveError) {
      setError(saveError?.message || 'Could not save the cover.')
    } finally {
      setBusyKey(null)
    }
  }

  const handlePick = program => event => {
    const file = event.target.files?.[0]
    // Cleared so the same file can be picked again after an error.
    event.target.value = ''
    if (!file) return
    save(program, async () => (await uploadMedia(await coverImageFrom(file), 'covers')).path)
  }

  const handleRemove = async program => {
    if (await confirm(removeCoverPrompt(program))) save(program, async () => null)
  }

  if (programs.length === 0) return null

  return (
    <SectionCard>
      <PanelHeading
        title="Program covers"
        intro="The picture clients see for each program. Upright photos fit best. A program without a cover shows a DeluxFit photo."
      />
      <FormError body={error} />
      <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
        {programs.map(program => {
          const busy = busyKey === program.key
          const disabled = locked || busyKey !== null
          const inputId = `program-cover-${program.key}`
          return (
            <li
              key={program.key}
              className="flex flex-col overflow-hidden rounded-df-md bg-df-surface-2 shadow-df-sm"
            >
              <ProgramCover
                program={program}
                url={covers[program.coverPath]}
                sizes="(min-width: 640px) 16rem, 50vw"
              />
              <div className="flex flex-1 flex-col gap-3 p-3 sm:p-4">
                <p className="font-400 break-words font-display text-base uppercase leading-[1.1] text-df-text">
                  {program.name}
                </p>
                <div className="mt-auto flex flex-wrap items-center gap-2">
                  <input
                    id={inputId}
                    type="file"
                    accept="image/*"
                    className="peer sr-only"
                    disabled={disabled}
                    onChange={handlePick(program)}
                  />
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="peer-focus-visible:shadow-df-ring peer-disabled:pointer-events-none peer-disabled:opacity-50"
                  >
                    <label htmlFor={inputId} className="cursor-pointer">
                      {busy ? (
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      ) : (
                        <ImagePlus className="h-4 w-4" aria-hidden="true" />
                      )}
                      <span>{busy ? 'Saving…' : program.coverPath ? 'Change' : 'Add Cover'}</span>
                      <span className="sr-only">: {program.name}</span>
                    </label>
                  </Button>
                  {program.coverPath && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      disabled={disabled}
                      onClick={() => handleRemove(program)}
                      aria-label={`Remove cover: ${program.name}`}
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  )}
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </SectionCard>
  )
}
