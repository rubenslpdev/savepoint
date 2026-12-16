import { Close, Search, Trophy } from 'pixelarticons/react'
import { GENRES, PLATFORMS } from '../../types/game'
import { playClick, playSelect } from '../../utils/sound'
import { PixelButton, PixelCard } from '../ui'
import type { BacklogFilters } from './backlogFilters'

export interface FilterBarProps {
  filters: BacklogFilters
  resultCount: number
  totalCount: number
  onChange: (filters: BacklogFilters) => void
  onClear: () => void
}

const CONTROL_CLASSES =
  'w-full rounded-lg border border-line bg-bg-main px-3 py-2.5 font-body text-sm text-text-main placeholder:text-text-dim/70 focus-visible:border-accent-yellow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-yellow'

const SELECT_CLASSES = `${CONTROL_CLASSES} cursor-pointer appearance-none pr-9`

function hasActiveFilters(filters: BacklogFilters): boolean {
  return (
    filters.search.trim() !== '' ||
    filters.genre !== 'all' ||
    filters.platform !== 'all' ||
    filters.only100Percent
  )
}

export function FilterBar({
  filters,
  resultCount,
  totalCount,
  onChange,
  onClear,
}: FilterBarProps) {
  const active = hasActiveFilters(filters)

  const handleSelectChange = (
    key: 'genre' | 'platform',
    value: string,
  ) => {
    playSelect()
    onChange({
      ...filters,
      [key]: value,
    } as BacklogFilters)
  }

  const handleClear = () => {
    if (!active) return
    playClick()
    onClear()
  }

  const handleToggle100 = () => {
    playSelect()
    onChange({ ...filters, only100Percent: !filters.only100Percent })
  }

  return (
    <PixelCard variant="teal" padding="md">
      <div className="flex flex-col gap-4">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div className="sm:col-span-2 lg:col-span-1">
            <label
              htmlFor="backlog-search"
              className="mb-1.5 block font-pixel text-[11px] uppercase leading-none tracking-wide text-text-dim"
            >
              Search
            </label>
            <div className="relative">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-dim"
              />
              <input
                id="backlog-search"
                type="search"
                value={filters.search}
                onChange={(event) =>
                  onChange({ ...filters, search: event.target.value })
                }
                placeholder="Title, developer, genre..."
                className={`${CONTROL_CLASSES} pl-9`}
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="backlog-genre"
              className="mb-1.5 block font-pixel text-[11px] uppercase leading-none tracking-wide text-text-dim"
            >
              Genre
            </label>
            <div className="relative">
              <select
                id="backlog-genre"
                value={filters.genre}
                onChange={(event) =>
                  handleSelectChange('genre', event.target.value)
                }
                className={SELECT_CLASSES}
              >
                <option value="all">All Genres</option>
                {GENRES.map((genre) => (
                  <option key={genre} value={genre}>
                    {genre}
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

          <div>
            <label
              htmlFor="backlog-platform"
              className="mb-1.5 block font-pixel text-[11px] uppercase leading-none tracking-wide text-text-dim"
            >
              Platform
            </label>
            <div className="relative">
              <select
                id="backlog-platform"
                value={filters.platform}
                onChange={(event) =>
                  handleSelectChange('platform', event.target.value)
                }
                className={SELECT_CLASSES}
              >
                <option value="all">All Platforms</option>
                {PLATFORMS.map((platform) => (
                  <option key={platform} value={platform}>
                    {platform}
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
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            role="switch"
            aria-checked={filters.only100Percent}
            onClick={handleToggle100}
            className={[
              'inline-flex cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-2 font-pixel text-[11px] uppercase leading-none tracking-wide transition-colors sm:text-[12px]',
              filters.only100Percent
                ? 'border-accent-yellow/60 bg-accent-yellow/10 text-text-main'
                : 'border-line bg-bg-main text-text-dim hover:text-text-main',
            ].join(' ')}
          >
            <span
              aria-hidden="true"
              className={[
                'relative h-4 w-7 shrink-0 rounded-full border transition-colors',
                filters.only100Percent
                  ? 'border-accent-yellow/60 bg-accent-yellow/30'
                  : 'border-line bg-surface-dark',
              ].join(' ')}
            >
              <span
                className={[
                  'absolute top-0.5 h-2.5 w-2.5 rounded-full transition-all duration-150',
                  filters.only100Percent
                    ? 'left-3.5 bg-accent-yellow'
                    : 'left-0.5 bg-text-dim',
                ].join(' ')}
              />
            </span>
            <Trophy className="h-4 w-4 shrink-0" aria-hidden="true" />
            100% / Platinum
          </button>

          <PixelButton
            variant="secondary"
            size="sm"
            onClick={handleClear}
            disabled={!active}
            title="Clear all active filters"
          >
            <Close className="h-4 w-4 shrink-0" aria-hidden="true" />
            Clear Filters
          </PixelButton>

          <p
            aria-live="polite"
            className="ml-auto font-pixel text-[11px] uppercase leading-relaxed text-text-main sm:text-[12px]"
          >
            Showing <span className="text-accent-yellow">{resultCount}</span> of{' '}
            {totalCount} games
          </p>
        </div>
      </div>
    </PixelCard>
  )
}
