import type { Game, Genre, Platform } from '../../types/game'

export interface BacklogFilters {
  search: string
  genre: Genre | 'all'
  platform: Platform | 'all'
  only100Percent: boolean
}

export const EMPTY_BACKLOG_FILTERS: BacklogFilters = {
  search: '',
  genre: 'all',
  platform: 'all',
  only100Percent: false,
}

export function hasActiveFilters(filters: BacklogFilters): boolean {
  return (
    filters.search.trim() !== '' ||
    filters.genre !== 'all' ||
    filters.platform !== 'all' ||
    filters.only100Percent
  )
}

/** Apply the backlog search and filters to a game list. */
export function filterGames(
  games: readonly Game[],
  filters: BacklogFilters,
): Game[] {
  const query = filters.search.trim().toLowerCase()

  return games.filter((game) => {
    if (filters.genre !== 'all' && !game.genres.includes(filters.genre)) {
      return false
    }
    if (filters.platform !== 'all' && game.platform !== filters.platform) {
      return false
    }
    if (filters.only100Percent && !game.completed100Percent) {
      return false
    }
    if (!query) return true

    return [
      game.title,
      game.developer,
      game.platform,
      ...game.genres,
      game.review ?? '',
    ]
      .join(' ')
      .toLowerCase()
      .includes(query)
  })
}
