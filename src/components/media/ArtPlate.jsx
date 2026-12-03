import { cn } from '@deluxfit/ds'
import { imageArrived, recoverImage } from '@/utils/images/ImageUtility'

// The drawing has no background, so the section picks one.
export default function ArtPlate({ src, alt, className }) {
  return (
    <img
      src={src}
      alt={alt}
      width="320"
      height="176"
      loading="lazy"
      decoding="async"
      draggable="false"
      onError={recoverImage}
      onLoad={imageArrived}
      className={cn('h-auto w-full select-none', className)}
    />
  )
}
