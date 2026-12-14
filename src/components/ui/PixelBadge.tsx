import type { HTMLAttributes } from 'react'

export type PixelBadgeVariant =
  | 'yellow'
  | 'green'
  | 'red'
  | 'coral'
  | 'teal'
  | 'purple'
  | 'gray'

export interface PixelBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: PixelBadgeVariant
  size?: 'sm' | 'md'
  /** Dims and desaturates the badge for locked achievements. */
  locked?: boolean
}

const VARIANT_CLASSES: Record<PixelBadgeVariant, string> = {
  yellow: 'bg-accent-yellow text-pixel-outline',
  green: 'bg-accent-green text-pixel-outline',
  red: 'bg-accent-red text-pixel-outline',
  coral: 'bg-accent-coral text-pixel-outline',
  teal: 'bg-surface-light text-pixel-outline',
  purple: 'bg-surface-purple text-text-main',
  gray: 'bg-surface-dark text-text-main',
}

const SIZE_CLASSES = {
  sm: 'px-1.5 py-1 text-[8px]',
  md: 'px-2 py-1.5 text-[9px]',
}

export function PixelBadge({
  variant = 'yellow',
  size = 'md',
  locked = false,
  className = '',
  children,
  ...props
}: PixelBadgeProps) {
  const classes = [
    'inline-flex items-center gap-1 rounded-none border-2 border-pixel-outline font-pixel uppercase leading-none tracking-wide shadow-pixel-sm',
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    locked ? 'opacity-50 grayscale' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <span className={classes} {...props}>
      {children}
    </span>
  )
}
