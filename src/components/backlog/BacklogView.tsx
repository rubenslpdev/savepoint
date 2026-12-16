import { useMemo, useState } from 'react'
import type { Game, PlayerProfile } from '../../types/game'
import { playClick } from '../../utils/sound'
import { PixelButton, PixelCard } from '../ui'
import {
  EMPTY_BACKLOG_FILTERS,
  type BacklogFilters,
} from './backlogFilters'
import { FilterBar } from './FilterBar'
import { GameCard } from './GameCard'
import { GameDetailModal } from './GameDetailModal'

export interface BacklogViewProps {
  profile: PlayerProfile
  onEditGame: (game: Game) => void
}

export function BacklogView({ profile, onEditGame }: BacklogViewProps) {
  const [filters, setFilters] = useState<BacklogFilters>(EMPTY_BACKLOG_FILTERS)
  const [selectedGame, setSelectedGame] = useState<Game | null>(null)

  const filteredGames = useMemo(() => {
    const query = filters.search.trim().toLowerCase()

    return profile.games.filter((game) => {
      if (filters.genre !== 'all' && !game.genres.includes(filters.genre)) {
        return false
      }
      if (filters.platform !== 'all' && game.platform !== filters.platform) {
        return false
      }
      if (filters.only100Percent && !game.completed100Percent) {
        return false
      }
      if (query) {
        const haystack = [
          game.title,
          game.developer,
          game.platform,
          ...game.genres,
          game.review ?? '',
        ]
          .join(' ')
          .toLowerCase()
        if (!haystack.includes(query)) return false
      }
      return true
    })
  }, [profile.games, filters])

  const hasActiveFilters =
    filters.search.trim() !== '' ||
    filters.genre !== 'all' ||
    filters.platform !== 'all' ||
    filters.only100Percent

  const clearFilters = () => {
    setFilters(EMPTY_BACKLOG_FILTERS)
  }

  const handleCloseDetail = () => {
    playClick()
    setSelectedGame(null)
  }

  const handleEditDetail = (game: Game) => {
    playClick()
    setSelectedGame(null)
    onEditGame(game)
  }

  return (
    <div className="flex flex-col gap-5 sm:gap-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-pixel text-[9px] uppercase leading-relaxed tracking-[0.16em] text-accent-green">
            Backlog
          </p>
          <h2 className="mt-2 font-pixel text-base leading-relaxed tracking-wide text-accent-yellow sm:text-lg">
            Completed Games Library
          </h2>
          <p className="mt-2 max-w-2xl font-body text-xs leading-relaxed text-text-dim">
            {profile.tagline}
          </p>
        </div>
      </div>

      <FilterBar
        filters={filters}
        resultCount={filteredGames.length}
        totalCount={profile.games.length}
        onChange={setFilters}
        onClear={clearFilters}
      />

      {filteredGames.length > 0 ? (
        <section
          aria-label="Completed games"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {filteredGames.map((game) => (
            <GameCard key={game.id} game={game} onSelect={setSelectedGame} />
          ))}
        </section>
      ) : (
        <PixelCard
          variant="dark"
          padding="lg"
          className="flex flex-col items-center gap-4 py-10 text-center"
        >
          <p className="font-pixel text-base uppercase leading-relaxed text-accent-yellow sm:text-lg">
            {profile.games.length === 0
              ? 'No Completed Games Yet'
              : 'No Games Match Your Filters'}
          </p>
          <p className="max-w-md font-body text-xs leading-relaxed text-text-dim">
            {profile.games.length === 0
              ? 'Add your first completed game with the + New Game button to start your backlog.'
              : 'Try a different search term, adjust the genre or platform filter, or clear all active filters.'}
          </p>
          {hasActiveFilters ? (
            <PixelButton
              variant="primary"
              onClick={() => {
                playClick()
                clearFilters()
              }}
            >
              Clear Filters
            </PixelButton>
          ) : null}
        </PixelCard>
      )}

      <GameDetailModal
        game={selectedGame}
        onClose={handleCloseDetail}
        onEdit={handleEditDetail}
      />
    </div>
  )
}
