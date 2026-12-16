import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useState } from 'react'
import { BacklogView } from './components/backlog'
import { DashboardView } from './components/dashboard'
import { Footer, TopBar } from './components/layout'
import {
  AddGameModal,
  LevelUpToast,
  type AddGameNotification,
} from './components/modals'
import { useSavePointStore } from './hooks/useSavePointStore'
import type { AppView, Game } from './types/game'
import {
  calculateGameXP,
  calculateLevelFromXP,
  calculateTotalXP,
  getLevelProgress,
} from './utils/gamification'
import {
  playSelect,
  setSfxEnabled as configureSfx,
} from './utils/sound'

function App() {
  const {
    activeProfile,
    sfxEnabled,
    setSfxEnabled,
    addGame,
    updateGame,
  } = useSavePointStore()

  const [activeView, setActiveView] = useState<AppView>('dashboard')
  const [newGameOpen, setNewGameOpen] = useState(false)
  const [editingGame, setEditingGame] = useState<Game | null>(null)
  const [modalSession, setModalSession] = useState(0)
  const [notification, setNotification] =
    useState<AddGameNotification | null>(null)

  const dismissNotification = useCallback(() => {
    setNotification(null)
  }, [])

  const handleToggleSfx = () => {
    const nextEnabled = !sfxEnabled
    setSfxEnabled(nextEnabled)
    configureSfx(nextEnabled)
    if (nextEnabled) playSelect()
  }

  const handleAddGame = (game: Game) => {
    const xpEarned = calculateGameXP(game).totalXP
    const previousXP = calculateTotalXP(activeProfile.games)
    const nextXP = previousXP + xpEarned
    const previousLevel = calculateLevelFromXP(previousXP)
    const nextProgress = getLevelProgress(nextXP)

    addGame(game)
    setNewGameOpen(false)
    setNotification({
      id: `${game.id}-${Date.now()}`,
      gameTitle: game.title,
      xpEarned,
      previousLevel,
      newLevel: nextProgress.level,
      newRankTitle: nextProgress.rankTitle,
      levelUp: nextProgress.level > previousLevel,
    })
  }

  const openNewGame = () => {
    setNotification(null)
    setEditingGame(null)
    setModalSession((session) => session + 1)
    setNewGameOpen(true)
  }

  const openEditGame = (game: Game) => {
    setNotification(null)
    setNewGameOpen(false)
    setEditingGame(game)
    setModalSession((session) => session + 1)
  }

  const closeGameModal = () => {
    setNewGameOpen(false)
    setEditingGame(null)
  }

  const handleSubmitGame = (game: Game) => {
    if (editingGame) {
      updateGame(game)
      closeGameModal()
      return
    }
    handleAddGame(game)
  }

  return (
    <div className="flex min-h-screen flex-col bg-pixel-grid text-text-main">
      <TopBar
        activeView={activeView}
        onViewChange={setActiveView}
        onNewGame={openNewGame}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <h1 className="sr-only">Save Point — 16-bit game completion tracker</h1>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeView}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16, ease: 'linear' }}
          >
            {activeView === 'dashboard' ? (
              <DashboardView profile={activeProfile} />
            ) : (
              <BacklogView
                key={activeProfile.id}
                profile={activeProfile}
                onEditGame={openEditGame}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer sfxEnabled={sfxEnabled} onToggleSfx={handleToggleSfx} />

      <AddGameModal
        key={modalSession}
        open={newGameOpen || editingGame !== null}
        initialGame={editingGame}
        onClose={closeGameModal}
        onSubmit={handleSubmitGame}
      />

      <LevelUpToast
        notification={notification}
        onDismiss={dismissNotification}
      />
    </div>
  )
}

export default App
