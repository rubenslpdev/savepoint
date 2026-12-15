import type { Genre, Platform } from '../../types/game'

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
