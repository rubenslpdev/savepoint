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
  yellow: 'border-accent-yellow/40 bg-accent-yellow/15 text-accent-yellow',
  green: 'border-accent-green/40 bg-accent-green/15 text-accent-green',
  red: 'border-accent-red/40 bg-accent-red/15 text-accent-red',
  coral: 'border-accent-coral/40 bg-accent-coral/15 text-accent-coral',
  teal: 'border-accent-green/30 bg-surface-teal text-accent-green',
  purple: 'border-line bg-bg-main text-text-main',
  gray: 'border-bronze/40 bg-surface-dark text-logo-yellow',
}

const SIZE_CLASSES = {
  sm: 'px-2 py-1 text-[10px]',
  md: 'px-2.5 py-1.5 text-[11px]',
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
    'inline-flex items-center gap-1 rounded-full border font-pixel uppercase leading-none tracking-wide',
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
