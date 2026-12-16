import { forwardRef, type ButtonHTMLAttributes } from 'react'

export type PixelButtonVariant = 'primary' | 'secondary' | 'success' | 'danger' | 'ghost'
export type PixelButtonSize = 'sm' | 'md' | 'lg'

export interface PixelButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: PixelButtonVariant
  size?: PixelButtonSize
}

const VARIANT_CLASSES: Record<PixelButtonVariant, string> = {
  primary:
    'bg-accent-yellow text-pixel-outline border-accent-yellow hover:bg-logo-yellow hover:border-logo-yellow',
  secondary:
    'bg-bg-main/70 text-text-main border-line hover:bg-surface-teal hover:border-line-strong',
  success:
    'bg-accent-green text-pixel-outline border-accent-green hover:bg-accent-green/85',
  danger:
    'bg-accent-red text-pixel-outline border-accent-red hover:bg-accent-red/85',
  ghost:
    'bg-transparent text-text-dim border-transparent hover:bg-bg-content hover:text-text-main',
}

const SIZE_CLASSES: Record<PixelButtonSize, string> = {
  sm: 'px-3 py-2 text-[12px] gap-1.5',
  md: 'px-4 py-2.5 text-[12px] gap-2',
  lg: 'px-5 py-3 text-[13px] gap-2.5',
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
      'inline-flex select-none items-center justify-center rounded-lg border font-pixel uppercase leading-none tracking-wide',
      'transition-colors duration-150 active:translate-y-px',
      'disabled:cursor-not-allowed disabled:opacity-50 disabled:active:translate-y-0',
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
