import { Close, Search, Trophy } from 'pixelarticons/react'
import { GENRES, PLATFORMS } from '../../types/game'
import { playSelect } from '../../utils/sound'
import {
  FIELD_CONTROL_CLASSES,
  FIELD_LABEL_CLASSES,
  PixelButton,
  PixelCard,
  PixelSelect,
  PixelToggle,
} from '../ui'
import { hasActiveFilters, type BacklogFilters } from './backlogFilters'

export interface FilterBarProps {
  filters: BacklogFilters
  resultCount: number
  totalCount: number
  onChange: (filters: BacklogFilters) => void
  onClear: () => void
}

export function FilterBar({
  filters,
  resultCount,
  totalCount,
  onChange,
  onClear,
}: FilterBarProps) {
  const active = hasActiveFilters(filters)

  const updateFilter = (patch: Partial<BacklogFilters>) => {
    playSelect()
    onChange({ ...filters, ...patch })
  }

  const handleClear = () => {
    if (active) onClear()
  }

  const handleToggle100 = () => {
    updateFilter({ only100Percent: !filters.only100Percent })
  }

  return (
    <PixelCard>
      <div className="flex flex-col gap-4">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div className="sm:col-span-2 lg:col-span-1">
            <label htmlFor="backlog-search" className={FIELD_LABEL_CLASSES}>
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
                className={`${FIELD_CONTROL_CLASSES} pl-9`}
              />
            </div>
          </div>

          <PixelSelect
            id="backlog-genre"
            label="Genre"
            value={filters.genre}
            options={GENRES}
            placeholderOption="All Genres"
            onChange={(event) =>
              updateFilter({
                genre: event.target.value as BacklogFilters['genre'],
              })
            }
          />

          <PixelSelect
            id="backlog-platform"
            label="Platform"
            value={filters.platform}
            options={PLATFORMS}
            placeholderOption="All Platforms"
            onChange={(event) =>
              updateFilter({
                platform: event.target.value as BacklogFilters['platform'],
              })
            }
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <PixelToggle
            checked={filters.only100Percent}
            onToggle={handleToggle100}
          >
            <Trophy className="h-4 w-4 shrink-0" aria-hidden="true" />
            100% / Platinum
          </PixelToggle>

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
