import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useState } from 'react'
import { BacklogView } from './components/backlog'
import { DashboardView } from './components/dashboard'
import { DemoBar, Footer, TopBar } from './components/layout'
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
    profiles,
    activeProfile,
    activeProfileId,
    setActiveProfile,
    sfxEnabled,
    setSfxEnabled,
    addGame,
    resetToDefaults,
  } = useSavePointStore()

  const [activeView, setActiveView] = useState<AppView>('dashboard')
  const [newGameOpen, setNewGameOpen] = useState(false)
  const [newGameSession, setNewGameSession] = useState(0)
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

  const handleReset = () => {
    setNotification(null)
    resetToDefaults()
  }

  return (
    <div className="flex min-h-screen flex-col bg-pixel-grid text-text-main">
      <TopBar
        activeView={activeView}
        onViewChange={setActiveView}
        onNewGame={() => {
          setNotification(null)
          setNewGameSession((session) => session + 1)
          setNewGameOpen(true)
        }}
        sfxEnabled={sfxEnabled}
        onToggleSfx={handleToggleSfx}
      />

      <DemoBar
        profiles={profiles}
        activeProfileId={activeProfileId}
        onProfileChange={setActiveProfile}
        onReset={handleReset}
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
              <BacklogView key={activeProfile.id} profile={activeProfile} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />

      <AddGameModal
        key={newGameSession}
        open={newGameOpen}
        onClose={() => setNewGameOpen(false)}
        onSubmit={handleAddGame}
      />

      <LevelUpToast
        notification={notification}
        onDismiss={dismissNotification}
      />
    </div>
  )
}

export default App
