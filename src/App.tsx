import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { DemoBar, Footer, TopBar } from './components/layout'
import { PixelBadge, PixelButton, PixelCard, PixelModal } from './components/ui'
import { useSavePointStore } from './hooks/useSavePointStore'
import type { AppView, PlayerProfile } from './types/game'
import {
  playSelect,
  setSfxEnabled as configureSfx,
} from './utils/sound'

function DashboardPlaceholder({ profile }: { profile: PlayerProfile }) {
  return (
    <PixelCard variant="dark" padding="lg" className="animate-pixel-pop">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
        <img
          src={profile.avatar}
          alt={`${profile.playerName} pixel avatar`}
          className="pixelated h-20 w-20 shrink-0 border-4 border-pixel-outline bg-surface-purple shadow-pixel"
        />
        <div className="min-w-0 flex-1">
          <p className="font-pixel text-[9px] uppercase leading-relaxed text-accent-green">
            Dashboard · {profile.name}
          </p>
          <h2 className="mt-2 font-pixel text-sm leading-relaxed text-accent-yellow sm:text-base">
            {profile.playerName}&apos;s Player Card
          </h2>
          <p className="mt-2 max-w-2xl font-body text-xs leading-relaxed text-text-main/85">
            {profile.tagline}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <PixelBadge variant="green">
              {profile.games.length} Completed Games
            </PixelBadge>
            <PixelBadge variant="yellow">Profile Ready</PixelBadge>
          </div>
        </div>
      </div>
      <p className="mt-6 border-t-2 border-pixel-outline pt-4 font-body text-xs leading-relaxed text-text-dim">
        Player status card, KPI cards, charts, and achievements will fill this
        dashboard view.
      </p>
    </PixelCard>
  )
}

function BacklogPlaceholder({ profile }: { profile: PlayerProfile }) {
  return (
    <PixelCard variant="teal" padding="lg" className="animate-pixel-pop">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="font-pixel text-[9px] uppercase leading-relaxed text-accent-yellow">
            Backlog · {profile.name}
          </p>
          <h2 className="mt-2 font-pixel text-sm leading-relaxed text-accent-green sm:text-base">
            Completed Games Library
          </h2>
        </div>
        <PixelBadge variant="coral">{profile.games.length} Games</PixelBadge>
      </div>
      <p className="mt-3 max-w-2xl font-body text-xs leading-relaxed text-text-main/85">
        {profile.tagline}
      </p>
      <p className="mt-6 border-t-2 border-pixel-outline pt-4 font-body text-xs leading-relaxed text-text-dim">
        The filterable cover grid and game detail modal will fill this view.
      </p>
    </PixelCard>
  )
}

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
              <DashboardPlaceholder profile={activeProfile} />
            ) : (
              <BacklogPlaceholder profile={activeProfile} />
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
