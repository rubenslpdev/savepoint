import type { IconComponent } from '../../types/ui'
import { cx } from '../../utils/cx'

export interface SegmentedOption<T extends string> {
  value: T
  label: string
  icon?: IconComponent
}

export interface SegmentedControlProps<T extends string> {
  options: readonly SegmentedOption<T>[]
  value: T
  onChange: (value: T) => void
  ariaLabel: string
  size?: 'sm' | 'md'
  className?: string
}

const SIZE_CLASSES = {
  sm: 'px-2.5 py-1.5 text-[11px] gap-1.5',
  md: 'px-3 py-2 text-[12px] gap-2',
}

/**
 * Pill-shaped segmented switch used for view navigation and chart grouping.
 */
export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  size = 'sm',
  className = '',
}: SegmentedControlProps<T>) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={cx(
        'inline-flex items-center gap-1 rounded-xl border border-line bg-bg-main/80 p-1',
        className,
      )}
    >
      {options.map(({ value: optionValue, label, icon: Icon }) => {
        const isActive = optionValue === value
        return (
          <button
            key={optionValue}
            type="button"
            onClick={() => onChange(optionValue)}
            aria-pressed={isActive}
            className={cx(
              'inline-flex cursor-pointer items-center justify-center rounded-lg border font-pixel uppercase leading-none tracking-wide transition-colors duration-150',
              SIZE_CLASSES[size],
              isActive
                ? 'border-line-strong bg-surface-teal text-accent-yellow shadow-pixel-sm'
                : 'border-transparent text-text-dim hover:text-text-main',
            )}
          >
            {Icon ? (
              <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            ) : null}
            {label}
          </button>
        )
      })}
    </div>
  )
}
