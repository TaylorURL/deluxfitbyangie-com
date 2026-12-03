import { cn } from '@deluxfit/ds'
import { imageArrived, imageBox, imageSrcSet, recoverImage } from '@/utils/images/ImageUtility'

const LOGO = '/deluxfit-logo.webp'

/**
 * The wordmark, used in the site header, the footer and each signed-in shell.
 * The file is black text with a red accent. On a dark background a filter turns
 * it white and keeps the red. Both states use the same filter list, so the
 * change animates smoothly.
 *
 * @param {object} props
 * @param {string} props.alt - empty when a sibling already names the link
 * @param {boolean} [props.inverted] - true over a dark ground
 * @param {string} [props.className] - the height it renders at
 */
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
