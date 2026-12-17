export const PLATFORMS = [
  'PC',
  'SNES',
  'NES',
  'Genesis',
  'Game Boy Advance',
  'Nintendo DS',
  'Nintendo 3DS',
  'Switch',
  'PS1',
  'PS2',
  'PS3',
  'PS4',
  'PS5',
  'Xbox 360',
  'Xbox One',
  'Xbox Series X|S',
  'Mobile',
] as const

export type Platform = (typeof PLATFORMS)[number]

export const GENRES = [
  'RPG',
  'Action',
  'Adventure',
  'Platformer',
  'Metroidvania',
  'Roguelike',
  'Puzzle',
  'Strategy',
  'Simulation',
  'Fighting',
  'Shooter',
  'Horror',
  'Indie',
  'Visual Novel',
  'Music',
] as const

export type Genre = (typeof GENRES)[number]

export const HEART_RATING_VALUES = [1, 2, 3, 4, 5] as const

/** Personal heart rating shown on game cards (1–5). */
export type HeartRating = (typeof HEART_RATING_VALUES)[number]

export interface Game {
  id: string
  title: string
  coverUrl: string
  developer: string
  releaseYear: number
  genres: Genre[]
  platform: Platform
  hoursPlayed: number
  rating: HeartRating
  /** True when the game was completed at 100% / all achievements unlocked. */
  completed100Percent: boolean
  /** ISO date string (YYYY-MM-DD) when the game was finished. */
  completionDate: string
  /** Optional personal review or notes. */
  review?: string
}

export interface PlayerProfile {
  id: string
  /** In-game player name displayed on the status card. */
  playerName: string
  /** Short profile description shown on the backlog view. */
  tagline: string
  /** Pixel-art avatar identifier or asset URL. */
  avatar: string
  games: Game[]
}

export type BadgeRarity = 'bronze' | 'silver' | 'gold'

export type BadgeIcon =
  | 'gamepad'
  | 'sword'
  | 'clock'
  | 'sparkles'
  | 'trophy'
  | 'checklist'
  | 'heart'
  | 'hourglass'

export interface Badge {
  id: string
  name: string
  description: string
  /** Human-readable unlock requirement shown on locked badges. */
  requirement: string
  /** Stable icon key for mapping to a pixel icon in the UI. */
  icon: BadgeIcon
  rarity: BadgeRarity
}

export interface BadgeProgress extends Badge {
  unlocked: boolean
  /** Unlock progress normalized between 0 and 1. */
  progress: number
  /** Short progress summary, e.g. "42 / 100 RPG hours". */
  progressText: string
}

export interface XPBreakdown {
  baseXP: number
  hoursBonus: number
  completion100Bonus: number
  totalXP: number
}

export interface LevelProgress {
  level: number
  totalXP: number
  /** Cumulative XP required to reach the start of the current level. */
  levelStartXP: number
  /** Cumulative XP required to reach the next level. */
  nextLevelXP: number
  /** XP earned inside the current level. */
  xpIntoLevel: number
  /** XP required to advance from the current level to the next. */
  xpForNextLevel: number
  /** XP still missing to reach the next level. */
  xpToNextLevel: number
  /** Normalized progress (0–1) toward the next level. */
  progress: number
  rankTitle: string
}

export interface DashboardKPIs {
  totalGames: number
  totalHours: number
  favoriteGenre: Genre | null
  favoriteGenreHours: number
  completed100Count: number
  totalXP: number
}

export interface GenreHoursDatum {
  genre: Genre
  hours: number
  games: number
}

export interface YearCompletionDatum {
  year: number
  count: number
  hours: number
}

export interface MonthCompletionDatum {
  month: string
  monthIndex: number
  count: number
  hours: number
}

export interface GameCatalogEntry {
  id: string
  title: string
  coverUrl: string
  developer: string
  releaseYear: number
  genres: Genre[]
  /** Suggested platform for new entries; the user can change it before saving. */
  defaultPlatform: Platform
  /** Featured in the one-click preset chips of the Add Game modal. */
  isPreset: boolean
}

export type AppView = 'dashboard' | 'backlog'
