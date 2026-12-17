import { HEART_RATING_VALUES, type HeartRating } from '../../types/game'
import { cx } from '../../utils/cx'
import { PixelHeart } from '../ui'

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
      aria-label={`${rating} out of ${HEART_RATING_VALUES.length} hearts`}
      className="inline-flex items-center gap-0.5"
    >
      {HEART_RATING_VALUES.map((value) => (
        <PixelHeart
          key={value}
          filled={value <= rating}
          className={cx(
            iconSize,
            'shrink-0',
            value <= rating ? 'text-accent-red' : 'text-line-strong',
          )}
        />
      ))}
    </span>
  )
}
