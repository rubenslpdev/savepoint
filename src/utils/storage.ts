import { DEFAULT_PROFILE_ID, MOCK_PROFILES } from '../data/mockGames'
import { GENRES, PLATFORMS } from '../types/game'
import type { Game, Genre, HeartRating, Platform } from '../types/game'

export const STORAGE_KEY = 'savepoint:v1:state'
export const DEFAULT_SFX_ENABLED = false

export interface SavePointState {
  activeProfileId: string
  gamesByProfile: Record<string, Game[]>
  sfxEnabled: boolean
}

function cloneGame(game: Game): Game {
  const copy: Game = {
    id: game.id,
    title: game.title,
    coverUrl: game.coverUrl,
    developer: game.developer,
    releaseYear: game.releaseYear,
    genres: [...game.genres],
    platform: game.platform,
    hoursPlayed: game.hoursPlayed,
    rating: game.rating,
    completed100Percent: game.completed100Percent,
    completionDate: game.completionDate,
  }
  if (game.review !== undefined) copy.review = game.review
  return copy
}

function cloneGames(games: readonly Game[]): Game[] {
  return games.map(cloneGame)
}

/** Fresh, mutable copy of the initial mock dataset. */
export function createDefaultState(): SavePointState {
  const gamesByProfile: Record<string, Game[]> = {}
  for (const profile of MOCK_PROFILES) {
    gamesByProfile[profile.id] = cloneGames(profile.games)
  }

  return {
    activeProfileId: DEFAULT_PROFILE_ID,
    gamesByProfile,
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
    value >= 1 &&
    value <= 5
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

function normalizeState(value: unknown): SavePointState {
  const defaults = createDefaultState()
  if (!isRecord(value)) return defaults

  const activeProfileId =
    typeof value.activeProfileId === 'string' &&
    MOCK_PROFILES.some((profile) => profile.id === value.activeProfileId)
      ? value.activeProfileId
      : defaults.activeProfileId

  const gamesByProfile: Record<string, Game[]> = { ...defaults.gamesByProfile }

  if (isRecord(value.gamesByProfile)) {
    for (const profile of MOCK_PROFILES) {
      const storedGames = value.gamesByProfile[profile.id]
      if (!Array.isArray(storedGames)) continue

      const normalized = storedGames
        .map(normalizeGame)
        .filter((game): game is Game => game !== null)

      // Corrupt non-empty lists fall back to defaults instead of silently wiping data.
      if (storedGames.length > 0 && normalized.length === 0) continue

      gamesByProfile[profile.id] = normalized
    }
  }

  const sfxEnabled =
    typeof value.sfxEnabled === 'boolean'
      ? value.sfxEnabled
      : defaults.sfxEnabled

  return { activeProfileId, gamesByProfile, sfxEnabled }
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

/** Restore the initial mock state and persist it to localStorage. */
export function resetToDefaults(): SavePointState {
  const defaults = createDefaultState()
  saveState(defaults)
  return defaults
}

/** Remove the persisted key so the next load starts from mock defaults. */
export function clearStoredState(): void {
  const storage = getStorage()
  if (!storage) return

  try {
    storage.removeItem(STORAGE_KEY)
  } catch {
    // Storage can be unavailable in private browsing contexts.
  }
}
