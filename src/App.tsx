import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { BacklogView } from './components/backlog'
import { DashboardView } from './components/dashboard'
import { DemoBar, Footer, TopBar } from './components/layout'
import { PixelBadge, PixelButton, PixelModal } from './components/ui'
import { useSavePointStore } from './hooks/useSavePointStore'
import type { AppView } from './types/game'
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
    resetToDefaults,
  } = useSavePointStore()

  const [activeView, setActiveView] = useState<AppView>('dashboard')
  const [newGameOpen, setNewGameOpen] = useState(false)

  const handleToggleSfx = () => {
    const nextEnabled = !sfxEnabled
    setSfxEnabled(nextEnabled)
    configureSfx(nextEnabled)
    if (nextEnabled) playSelect()
  }

  return (
    <div className="flex min-h-screen flex-col bg-pixel-grid text-text-main">
      <TopBar
        activeView={activeView}
        onViewChange={setActiveView}
        onNewGame={() => setNewGameOpen(true)}
        sfxEnabled={sfxEnabled}
        onToggleSfx={handleToggleSfx}
      />

      <DemoBar
        profiles={profiles}
        activeProfileId={activeProfileId}
        onProfileChange={setActiveProfile}
        onReset={resetToDefaults}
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

      <PixelModal
        open={newGameOpen}
        onClose={() => setNewGameOpen(false)}
        title="Add Completed Game"
        size="sm"
        footer={
          <PixelButton
            variant="secondary"
            onClick={() => setNewGameOpen(false)}
          >
            Close
          </PixelButton>
        }
      >
        <p>
          Cartridge search and XP celebrations are warming up. The full Add Game
          flow will be available in this modal shortly.
        </p>
        <div className="mt-4">
          <PixelBadge variant="yellow">+ New Game</PixelBadge>
        </div>
      </PixelModal>
    </div>
  )
}

export default App
