import { Heart } from 'pixelarticons/react'

export interface PixelHeartProps {
  /** Renders a solid pixel heart instead of the outlined one. */
  filled: boolean
  className?: string
}

/**
 * Pixel-art heart with solid and outlined variants.
 * The outlined variant reuses the pixelarticons heart glyph.
 */
export function PixelHeart({ filled, className = '' }: PixelHeartProps) {
  if (!filled) {
    return <Heart aria-hidden="true" className={className} />
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M2 4H4V2H10V4H14V2H20V4H22V12H20V14H18V16H16V18H14V20H13V22H11V20H10V18H8V16H6V14H4V12H2Z" />
    </svg>
  )
}
