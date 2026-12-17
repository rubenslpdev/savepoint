import type { ImgHTMLAttributes } from 'react'
import { cx } from '../../utils/cx'
import { getCoverFallbackHandler } from '../../utils/pixelArt'

export interface CoverImageProps
  extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt' | 'onError'> {
  title: string
  src: string
}

/** Game cover image with the deterministic pixel-art fallback on load failure. */
export function CoverImage({
  title,
  src,
  className,
  ...props
}: CoverImageProps) {
  return (
    <img
      src={src}
      alt={`${title} cover art`}
      onError={getCoverFallbackHandler(title)}
      className={cx('h-full w-full object-cover', className)}
      {...props}
    />
  )
}
