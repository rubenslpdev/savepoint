import type { HTMLAttributes } from 'react'
import { cx } from '../../utils/cx'

export type PixelBadgeVariant =
  | 'yellow'
  | 'green'
  | 'gold'
  | 'teal'
  | 'purple'
  | 'gray'

export interface PixelBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: PixelBadgeVariant
  size?: 'sm' | 'md'
}

const VARIANT_CLASSES: Record<PixelBadgeVariant, string> = {
  yellow: 'border-accent-yellow/40 bg-accent-yellow/15 text-accent-yellow',
  green: 'border-accent-green/40 bg-accent-green/15 text-accent-green',
  gold: 'border-logo-yellow/40 bg-logo-yellow/15 text-logo-yellow',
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
  className = '',
  children,
  ...props
}: PixelBadgeProps) {
  return (
    <span
      className={cx(
        'inline-flex items-center gap-1 rounded-full border font-pixel uppercase leading-none tracking-wide',
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  )
}
