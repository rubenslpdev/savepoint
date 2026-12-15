import { useCallback, useEffect, useMemo, useState } from 'react'
import { MOCK_PROFILES } from '../data/mockGames'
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
  profiles: PlayerProfile[]
  activeProfile: PlayerProfile
  activeProfileId: string
  sfxEnabled: boolean
  setActiveProfile: (profileId: string) => void
  setSfxEnabled: (enabled: boolean) => void
  toggleSfx: () => void
  addGame: (game: Game) => void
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

  const profiles = useMemo<PlayerProfile[]>(
    () =>
      MOCK_PROFILES.map((profile) => ({
        ...profile,
        games: state.gamesByProfile[profile.id] ?? [],
      })),
    [state.gamesByProfile],
  )

  const activeProfile =
    profiles.find((profile) => profile.id === state.activeProfileId) ??
    profiles[0]

  const setActiveProfile = useCallback((profileId: string) => {
    if (!MOCK_PROFILES.some((profile) => profile.id === profileId)) return
    setState((previous) =>
      previous.activeProfileId === profileId
        ? previous
        : { ...previous, activeProfileId: profileId },
    )
  }, [])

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
      const currentGames = previous.gamesByProfile[previous.activeProfileId] ?? []
      return {
        ...previous,
        gamesByProfile: {
          ...previous.gamesByProfile,
          [previous.activeProfileId]: [...currentGames, game],
        },
      }
    })
  }, [])

  const resetToDefaults = useCallback(() => {
    setState(resetStorageToDefaults())
  }, [])

  return {
    state,
    profiles,
    activeProfile,
    activeProfileId: state.activeProfileId,
    sfxEnabled: state.sfxEnabled,
    setActiveProfile,
    setSfxEnabled,
    toggleSfx,
    addGame,
    resetToDefaults,
  }
}
