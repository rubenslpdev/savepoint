import { useCallback, useEffect, useMemo, useState } from 'react'
import { DEFAULT_PROFILE } from '../data/mockGames'
import type { Game, PlayerProfile } from '../types/game'
import { setSfxEnabled as configureSfx } from '../utils/sound'
import {
  loadState,
  saveState,
  type SavePointState,
} from '../utils/storage'

interface UseSavePointStoreResult {
  activeProfile: PlayerProfile
  sfxEnabled: boolean
  setSfxEnabled: (enabled: boolean) => void
  addGame: (game: Game) => void
  updateGame: (game: Game) => void
}

export function useSavePointStore(): UseSavePointStoreResult {
  const [state, setState] = useState<SavePointState>(() => loadState())

  useEffect(() => {
    saveState(state)
  }, [state])

  useEffect(() => {
    configureSfx(state.sfxEnabled)
  }, [state.sfxEnabled])

  const activeProfile = useMemo<PlayerProfile>(
    () => ({ ...DEFAULT_PROFILE, games: state.games }),
    [state.games],
  )

  const setSfxEnabled = useCallback((enabled: boolean) => {
    setState((previous) =>
      previous.sfxEnabled === enabled
        ? previous
        : { ...previous, sfxEnabled: enabled },
    )
  }, [])

  const addGame = useCallback((game: Game) => {
    setState((previous) => ({
      ...previous,
      games: [...previous.games, game],
    }))
  }, [])

  const updateGame = useCallback((game: Game) => {
    setState((previous) => ({
      ...previous,
      games: previous.games.map((current) =>
        current.id === game.id ? game : current,
      ),
    }))
  }, [])

  return {
    activeProfile,
    sfxEnabled: state.sfxEnabled,
    setSfxEnabled,
    addGame,
    updateGame,
  }
}
