import { forwardRef, type ButtonHTMLAttributes } from 'react'

export type PixelButtonVariant = 'primary' | 'secondary' | 'success' | 'danger' | 'ghost'
export type PixelButtonSize = 'sm' | 'md' | 'lg'

export interface PixelButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: PixelButtonVariant
  size?: PixelButtonSize
}

const VARIANT_CLASSES: Record<PixelButtonVariant, string> = {
  primary:
    'bg-accent-yellow text-pixel-outline hover:bg-logo-yellow border-pixel-outline shadow-pixel',
  secondary:
    'bg-surface-purple text-text-main hover:bg-surface-light hover:text-pixel-outline border-pixel-outline shadow-pixel',
  success:
    'bg-accent-green text-pixel-outline hover:bg-logo-yellow border-pixel-outline shadow-pixel',
  danger:
    'bg-accent-red text-pixel-outline hover:bg-accent-coral border-pixel-outline shadow-pixel',
  ghost:
    'bg-transparent text-text-main hover:bg-bg-content border-pixel-outline shadow-pixel-sm',
}

const SIZE_CLASSES: Record<PixelButtonSize, string> = {
  sm: 'px-2.5 py-2 text-[9px] gap-1.5',
  md: 'px-4 py-3 text-[10px] gap-2',
  lg: 'px-5 py-3.5 text-xs gap-2.5',
}

export const PixelButton = forwardRef<HTMLButtonElement, PixelButtonProps>(
  function PixelButton(
    {
      variant = 'primary',
      size = 'md',
      type = 'button',
      className = '',
      children,
      ...props
    },
    ref,
  ) {
    const classes = [
      'inline-flex select-none items-center justify-center rounded-none border-4 font-pixel uppercase leading-none tracking-wide',
      'pixel-press active:translate-x-[2px] active:translate-y-[2px] active:shadow-none',
      'disabled:cursor-not-allowed disabled:opacity-50 disabled:active:translate-x-0 disabled:active:translate-y-0',
      VARIANT_CLASSES[variant],
      SIZE_CLASSES[size],
      className,
    ]
      .filter(Boolean)
      .join(' ')

    return (
      <button ref={ref} type={type} className={classes} {...props}>
        {children}
      </button>
    )
  },
)
