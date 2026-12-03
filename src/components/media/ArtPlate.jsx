import { cn } from '@deluxfit/ds'
import { imageArrived, recoverImage } from '@/utils/images/ImageUtility'

/**
 * A drawing from `public/art` that shows structure a photo can't, like how a
 * training week is laid out. It has no background, so the section picks one.
 * The SVG's own title is its accessible name. A failed load retries the same
 * way photos do.
 *
 * @param {object} props
 * @param {string} props.src - a file under /art
 * @param {string} props.alt - what the drawing shows
 */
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
