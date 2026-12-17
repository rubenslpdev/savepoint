import { useMemo, useState } from 'react'
import type { Game, PlayerProfile } from '../../types/game'
import { playClick } from '../../utils/sound'
import { PixelButton, PixelCard } from '../ui'
import {
  EMPTY_BACKLOG_FILTERS,
  filterGames,
  hasActiveFilters,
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

  const filteredGames = useMemo(
    () => filterGames(profile.games, filters),
    [profile.games, filters],
  )

  const hasGames = profile.games.length > 0
  const hasFilters = hasActiveFilters(filters)

  const clearFilters = () => {
    playClick()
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
      <div>
        <p className="font-pixel text-[12px] uppercase leading-relaxed tracking-[0.16em] text-accent-green">
          Backlog
        </p>
        <h2 className="mt-2 font-pixel text-lg leading-relaxed tracking-wide text-accent-yellow sm:text-xl">
          Completed Games Library
        </h2>
        <p className="mt-2 max-w-2xl font-body text-sm leading-relaxed text-text-dim">
          {profile.tagline}
        </p>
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
          <p className="font-pixel text-lg uppercase leading-relaxed text-accent-yellow sm:text-xl">
            {hasGames ? 'No Games Match Your Filters' : 'No Completed Games Yet'}
          </p>
          <p className="max-w-md font-body text-sm leading-relaxed text-text-dim">
            {hasGames
              ? 'Try a different search term, adjust the genre or platform filter, or clear all active filters.'
              : 'Add your first completed game with the + New Game button to start your backlog.'}
          </p>
          {hasFilters ? (
            <PixelButton variant="primary" onClick={clearFilters}>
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
