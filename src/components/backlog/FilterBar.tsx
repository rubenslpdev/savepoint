import { Check, Close, Search, Trophy } from 'pixelarticons/react'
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
  'w-full rounded-none border-2 border-pixel-outline bg-bg-main px-3 py-2.5 font-body text-xs text-text-main shadow-pixel-sm placeholder:text-text-dim/70 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent-yellow'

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
    <PixelCard variant="teal" padding="md" className="border-4">
      <div className="flex flex-col gap-4">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div className="sm:col-span-2 lg:col-span-1">
            <label
              htmlFor="backlog-search"
              className="mb-1.5 block font-pixel text-[8px] uppercase leading-none text-text-dim"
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
              className="mb-1.5 block font-pixel text-[8px] uppercase leading-none text-text-dim"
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
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 font-pixel text-[8px] text-text-dim"
              >
                ▼
              </span>
            </div>
          </div>

          <div>
            <label
              htmlFor="backlog-platform"
              className="mb-1.5 block font-pixel text-[8px] uppercase leading-none text-text-dim"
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
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 font-pixel text-[8px] text-text-dim"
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
              'pixel-press inline-flex cursor-pointer items-center gap-2 rounded-none border-2 border-pixel-outline px-3 py-2 font-pixel text-[8px] uppercase leading-none tracking-wide shadow-pixel-sm active:translate-x-[2px] active:translate-y-[2px] active:shadow-none sm:text-[9px]',
              filters.only100Percent
                ? 'bg-accent-yellow text-pixel-outline'
                : 'bg-surface-purple text-text-main hover:bg-surface-light hover:text-pixel-outline',
            ].join(' ')}
          >
            <span className="flex h-4 w-4 shrink-0 items-center justify-center border-2 border-pixel-outline bg-bg-main text-accent-green">
              {filters.only100Percent ? (
                <Check className="h-3 w-3" aria-hidden="true" />
              ) : null}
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
            className="ml-auto font-pixel text-[8px] uppercase leading-relaxed text-text-main sm:text-[9px]"
          >
            Showing <span className="text-accent-yellow">{resultCount}</span> of{' '}
            {totalCount} games
          </p>
        </div>
      </div>
    </PixelCard>
  )
}
