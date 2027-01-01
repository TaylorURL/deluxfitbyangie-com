import { useState } from 'react'
import { cn } from '@deluxfit/ds'
import { imageArrived, imageSrcSet, recoverImage } from '@/utils/images/ImageUtility'

// The program's title is always beside the cover, so the picture itself has no alt text.
// `url` is undefined while the cover's link loads, and null when it could not be opened.
export default function ProgramCover({ program, url, sizes, className }) {
  const [failedUrl, setFailedUrl] = useState(null)
  const waiting = Boolean(program.coverPath) && url === undefined
  const showsCover = Boolean(program.coverPath && url) && failedUrl !== url
  const picture = cn('absolute inset-0 h-full w-full object-cover', className)

  return (
    <span className="relative block aspect-[4/5] overflow-hidden bg-df-surface-2">
      {showsCover ? (
        <img
          key={url}
          src={url}
          alt=""
          decoding="async"
          draggable="false"
          onError={() => setFailedUrl(url)}
          className={picture}
        />
      ) : waiting ? null : (
        <img
          key={program.photo}
          src={program.photo}
          srcSet={imageSrcSet(program.photo)}
          sizes={sizes}
          alt=""
          decoding="async"
          draggable="false"
          onError={recoverImage}
          onLoad={imageArrived}
          className={picture}
        />
      )}
    </span>
  )
}
