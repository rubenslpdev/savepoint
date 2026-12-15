import { Heart } from 'pixelarticons/react'
import type { HeartRating } from '../../types/game'

export interface PixelHeartRatingProps {
  rating: HeartRating
  size?: 'sm' | 'md'
}

export function PixelHeartRating({
  rating,
  size = 'sm',
}: PixelHeartRatingProps) {
  const iconSize = size === 'md' ? 'h-5 w-5' : 'h-3.5 w-3.5'

  return (
    <span
      role="img"
      aria-label={`${rating} out of 5 hearts`}
      className="inline-flex items-center gap-0.5"
    >
      {[1, 2, 3, 4, 5].map((value) => (
        <Heart
          key={value}
          aria-hidden="true"
          className={[
            iconSize,
            'shrink-0',
            value <= rating ? 'text-accent-red' : 'text-pixel-outline/50',
          ].join(' ')}
        />
      ))}
    </span>
  )
}
