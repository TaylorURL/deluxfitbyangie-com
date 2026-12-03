import { cn } from '@deluxfit/ds'
import { imageArrived, imageBox, imageSrcSet, recoverImage } from '@/utils/images/ImageUtility'

const LOGO = '/deluxfit-logo.webp'

// The file is black text with a red accent; on a dark background a filter turns it white and
// keeps the red. Both states use the same filter list, so the change animates smoothly.
export default function BrandLogo({ alt, inverted = true, className }) {
  const box = imageBox(LOGO)
  return (
    <img
      src={LOGO}
      srcSet={imageSrcSet(LOGO)}
      sizes="10rem"
      width={box?.width}
      height={box?.height}
      alt={alt}
      draggable="false"
      onError={recoverImage}
      onLoad={imageArrived}
      className={cn(
        'w-auto select-none object-contain',
        inverted ? '[filter:invert(1)_hue-rotate(180deg)]' : '[filter:invert(0)_hue-rotate(0deg)]',
        className
      )}
    />
  )
}
