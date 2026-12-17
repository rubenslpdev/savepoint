import type { HTMLAttributes } from 'react'
import { cx } from '../../utils/cx'

export type PixelCardVariant = 'purple' | 'dark'
export type PixelCardPadding = 'none' | 'sm' | 'md' | 'lg'

export interface PixelCardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: PixelCardVariant
  padding?: PixelCardPadding
  /** Border utility classes. Defaults to a 1px neutral border. */
  borderClassName?: string
}

const VARIANT_CLASSES: Record<PixelCardVariant, string> = {
  purple: 'bg-bg-content text-text-main',
  dark: 'bg-bg-main text-text-main',
}

const PADDING_CLASSES: Record<PixelCardPadding, string> = {
  none: '',
  sm: 'p-3',
  md: 'p-4 sm:p-5',
  lg: 'p-5 sm:p-7',
}

const BASE_CLASSES = 'rounded-2xl shadow-pixel'

export function PixelCard({
  variant = 'purple',
  padding = 'md',
  borderClassName = 'border border-line',
  className = '',
  children,
  ...props
}: PixelCardProps) {
  return (
    <div
      className={cx(
        BASE_CLASSES,
        borderClassName,
        VARIANT_CLASSES[variant],
        PADDING_CLASSES[padding],
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}
