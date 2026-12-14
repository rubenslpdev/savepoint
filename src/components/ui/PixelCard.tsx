import type { HTMLAttributes } from 'react'

export type PixelCardVariant = 'purple' | 'teal' | 'light' | 'dark'
export type PixelCardPadding = 'none' | 'sm' | 'md' | 'lg'

export interface PixelCardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: PixelCardVariant
  padding?: PixelCardPadding
  /** Adds a subtle stepped entrance animation. */
  animated?: boolean
}

const VARIANT_CLASSES: Record<PixelCardVariant, string> = {
  purple: 'bg-surface-purple text-text-main',
  teal: 'bg-surface-teal text-text-main',
  light: 'bg-surface-light text-pixel-outline',
  dark: 'bg-bg-main text-text-main',
}

const PADDING_CLASSES: Record<PixelCardPadding, string> = {
  none: '',
  sm: 'p-3',
  md: 'p-4 sm:p-5',
  lg: 'p-5 sm:p-7',
}

export function PixelCard({
  variant = 'purple',
  padding = 'md',
  animated = false,
  className = '',
  children,
  ...props
}: PixelCardProps) {
  const classes = [
    'rounded-none border-4 border-pixel-outline shadow-pixel',
    VARIANT_CLASSES[variant],
    PADDING_CLASSES[padding],
    animated ? 'animate-pixel-pop' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  )
}
