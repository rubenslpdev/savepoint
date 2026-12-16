import { useCallback, useEffect, useMemo, useState } from 'react'
import { DEFAULT_PROFILE_ID, MOCK_PROFILES } from '../data/mockGames'
import type { Game, PlayerProfile } from '../types/game'
import { setSfxEnabled as configureSfx } from '../utils/sound'
import {
  loadState,
  resetToDefaults as resetStorageToDefaults,
  saveState,
  type SavePointState,
} from '../utils/storage'

export interface UseSavePointStoreResult {
  state: SavePointState
  activeProfile: PlayerProfile
  sfxEnabled: boolean
  setSfxEnabled: (enabled: boolean) => void
  toggleSfx: () => void
  addGame: (game: Game) => void
  updateGame: (game: Game) => void
  resetToDefaults: () => void
}

export function useSavePointStore(): UseSavePointStoreResult {
  const [state, setState] = useState<SavePointState>(() => loadState())

  useEffect(() => {
    saveState(state)
  }, [state])

  useEffect(() => {
    configureSfx(state.sfxEnabled)
  }, [state.sfxEnabled])

  const activeProfile = useMemo<PlayerProfile>(() => {
    const baseProfile = MOCK_PROFILES[0]
    return {
      ...baseProfile,
      games: state.gamesByProfile[DEFAULT_PROFILE_ID] ?? [],
    }
  }, [state.gamesByProfile])

  const setSfxEnabled = useCallback((enabled: boolean) => {
    setState((previous) =>
      previous.sfxEnabled === enabled
        ? previous
        : { ...previous, sfxEnabled: enabled },
    )
  }, [])

  const toggleSfx = useCallback(() => {
    setState((previous) => ({
      ...previous,
      sfxEnabled: !previous.sfxEnabled,
    }))
  }, [])

  const addGame = useCallback((game: Game) => {
    setState((previous) => {
      const currentGames = previous.gamesByProfile[DEFAULT_PROFILE_ID] ?? []
      return {
        ...previous,
        gamesByProfile: {
          ...previous.gamesByProfile,
          [DEFAULT_PROFILE_ID]: [...currentGames, game],
        },
      }
    })
  }, [])

  const updateGame = useCallback((game: Game) => {
    setState((previous) => {
      const currentGames = previous.gamesByProfile[DEFAULT_PROFILE_ID] ?? []
      return {
        ...previous,
        gamesByProfile: {
          ...previous.gamesByProfile,
          [DEFAULT_PROFILE_ID]: currentGames.map((current) =>
            current.id === game.id ? game : current,
          ),
        },
      }
    })
  }, [])

  const resetToDefaults = useCallback(() => {
    setState(resetStorageToDefaults())
  }, [])

  return {
    state,
    activeProfile,
    sfxEnabled: state.sfxEnabled,
    setSfxEnabled,
    toggleSfx,
    addGame,
    updateGame,
    resetToDefaults,
  }
}
