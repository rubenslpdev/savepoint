import type { ReactNode } from 'react'
import { cx } from '../../utils/cx'

export interface PixelToggleProps {
  checked: boolean
  onToggle: () => void
  disabled?: boolean
  children: ReactNode
  className?: string
}

export function PixelToggle({
  checked,
  onToggle,
  disabled = false,
  children,
  className,
}: PixelToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={onToggle}
      className={cx(
        'inline-flex cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-2 font-pixel text-[11px] uppercase leading-none tracking-wide transition-colors disabled:cursor-wait disabled:opacity-60 sm:text-[12px]',
        checked
          ? 'border-accent-yellow/60 bg-accent-yellow/10 text-text-main'
          : 'border-line bg-bg-main text-text-dim hover:text-text-main',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cx(
          'relative h-4 w-7 shrink-0 rounded-full border transition-colors',
          checked
            ? 'border-accent-yellow/60 bg-accent-yellow/30'
            : 'border-line bg-surface-dark',
        )}
      >
        <span
          className={cx(
            'absolute top-0.5 h-2.5 w-2.5 rounded-full transition-all duration-150',
            checked ? 'left-3.5 bg-accent-yellow' : 'left-0.5 bg-text-dim',
          )}
        />
      </span>
      {children}
    </button>
  )
}
