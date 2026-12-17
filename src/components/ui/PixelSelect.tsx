import type { SelectHTMLAttributes } from 'react'
import { cx } from '../../utils/cx'
import {
  FIELD_LABEL_CLASSES,
  FIELD_SELECT_CLASSES,
} from './formStyles'

export interface PixelSelectProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'id'> {
  id: string
  label: string
  options: readonly string[]
  /** Optional leading option, e.g. "All Genres". */
  placeholderOption?: string
}

export function PixelSelect({
  id,
  label,
  options,
  placeholderOption,
  className,
  ...props
}: PixelSelectProps) {
  return (
    <div>
      <label htmlFor={id} className={FIELD_LABEL_CLASSES}>
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          className={cx(FIELD_SELECT_CLASSES, className)}
          {...props}
        >
          {placeholderOption ? (
            <option value="all">{placeholderOption}</option>
          ) : null}
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[11px] text-text-dim"
        >
          ▼
        </span>
      </div>
    </div>
  )
}
