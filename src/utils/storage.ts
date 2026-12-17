import { DEFAULT_PROFILE } from '../data/mockGames'
import { GENRES, HEART_RATING_VALUES, PLATFORMS } from '../types/game'
import type { Game, Genre, HeartRating, Platform } from '../types/game'

const STORAGE_KEY = 'savepoint:v1:state'
const DEFAULT_SFX_ENABLED = true

export interface SavePointState {
  games: Game[]
  sfxEnabled: boolean
}

function cloneGame(game: Game): Game {
  return { ...game, genres: [...game.genres] }
}

/** Fresh, mutable copy of the initial mock dataset. */
function createDefaultState(): SavePointState {
  return {
    games: DEFAULT_PROFILE.games.map(cloneGame),
    sfxEnabled: DEFAULT_SFX_ENABLED,
  }
}

function getStorage(): Storage | null {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage
    }
    if (typeof localStorage !== 'undefined') {
      return localStorage
    }
  } catch {
    return null
  }
  return null
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isGenre(value: unknown): value is Genre {
  return typeof value === 'string' && (GENRES as readonly string[]).includes(value)
}

function isPlatform(value: unknown): value is Platform {
  return typeof value === 'string' && (PLATFORMS as readonly string[]).includes(value)
}

function isHeartRating(value: unknown): value is HeartRating {
  return (
    typeof value === 'number' &&
    Number.isInteger(value) &&
    value >= HEART_RATING_VALUES[0] &&
    value <= HEART_RATING_VALUES[HEART_RATING_VALUES.length - 1]
  )
}

function normalizeGame(value: unknown): Game | null {
  if (!isRecord(value)) return null

  const {
    id,
    title,
    coverUrl,
    developer,
    releaseYear,
    genres,
    platform,
    hoursPlayed,
    rating,
    completed100Percent,
    completionDate,
    review,
  } = value

  if (
    typeof id !== 'string' ||
    id.trim() === '' ||
    typeof title !== 'string' ||
    title.trim() === '' ||
    typeof coverUrl !== 'string' ||
    typeof developer !== 'string' ||
    typeof releaseYear !== 'number' ||
    !Number.isInteger(releaseYear) ||
    releaseYear < 1950 ||
    !Array.isArray(genres) ||
    !isPlatform(platform) ||
    typeof hoursPlayed !== 'number' ||
    !Number.isFinite(hoursPlayed) ||
    hoursPlayed < 0 ||
    !isHeartRating(rating) ||
    typeof completed100Percent !== 'boolean' ||
    typeof completionDate !== 'string' ||
    !/^\d{4}-\d{2}-\d{2}/.test(completionDate)
  ) {
    return null
  }

  const validGenres = [...new Set(genres.filter(isGenre))]
  if (validGenres.length === 0) return null

  const game: Game = {
    id,
    title,
    coverUrl,
    developer,
    releaseYear,
    genres: validGenres,
    platform,
    hoursPlayed,
    rating,
    completed100Percent,
    completionDate,
  }
  if (typeof review === 'string') game.review = review
  return game
}

function readStoredGames(value: unknown): Game[] | null {
  if (!Array.isArray(value)) return null

  const normalized = value
    .map(normalizeGame)
    .filter((game): game is Game => game !== null)

  // Corrupt non-empty lists fall back to defaults instead of silently wiping data.
  if (value.length > 0 && normalized.length === 0) return null
  return normalized
}

function readGamesFromState(value: Record<string, unknown>): Game[] | null {
  const currentGames = readStoredGames(value.games)
  if (currentGames) return currentGames

  // Migrate data saved before multi-profile support was removed.
  if (!isRecord(value.gamesByProfile)) return null
  return readStoredGames(value.gamesByProfile[DEFAULT_PROFILE.id])
}

function normalizeState(value: unknown): SavePointState {
  const defaults = createDefaultState()
  if (!isRecord(value)) return defaults

  const games = readGamesFromState(value) ?? defaults.games
  const sfxEnabled =
    typeof value.sfxEnabled === 'boolean'
      ? value.sfxEnabled
      : defaults.sfxEnabled

  return { games, sfxEnabled }
}

/** Load persisted state from localStorage, falling back to defaults on any error. */
export function loadState(): SavePointState {
  const storage = getStorage()
  if (!storage) return createDefaultState()

  try {
    const raw = storage.getItem(STORAGE_KEY)
    if (!raw) return createDefaultState()
    return normalizeState(JSON.parse(raw) as unknown)
  } catch {
    return createDefaultState()
  }
}

/** Persist the full app state to localStorage. Returns false if unavailable. */
export function saveState(state: SavePointState): boolean {
  const storage = getStorage()
  if (!storage) return false

  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(state))
    return true
  } catch {
    return false
  }
}
