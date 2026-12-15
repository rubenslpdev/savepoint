import { Gamepad, Home, Plus, Save } from 'pixelarticons/react'
import type { AppView } from '../../types/game'
import { playClick } from '../../utils/sound'
import { PixelButton, SegmentedControl } from '../ui'

export interface TopBarProps {
  activeView: AppView
  onViewChange: (view: AppView) => void
  onNewGame: () => void
}

const VIEW_OPTIONS = [
  { value: 'dashboard', label: 'Dashboard', icon: Home },
  { value: 'backlog', label: 'Backlog', icon: Gamepad },
] as const

export function TopBar({
  activeView,
  onViewChange,
  onNewGame,
}: TopBarProps) {
  const handleViewChange = (view: AppView) => {
    playClick()
    onViewChange(view)
  }

  const handleNewGame = () => {
    playClick()
    onNewGame()
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg-main/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => handleViewChange('dashboard')}
          aria-label="Save Point — go to Dashboard"
          className="flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg"
        >
          <span className="font-pixel text-sm uppercase leading-none tracking-[0.08em] text-accent-yellow sm:text-lg">
            Save
          </span>
          <Save
            className="h-5 w-5 shrink-0 text-text-dim sm:h-6 sm:w-6"
            aria-hidden="true"
          />
          <span className="hidden font-pixel text-sm uppercase leading-none tracking-[0.08em] text-accent-green sm:inline sm:text-lg">
            Point
          </span>
        </button>

        <div className="flex items-center gap-2 sm:gap-3">
          <SegmentedControl
            options={VIEW_OPTIONS}
            value={activeView}
            onChange={handleViewChange}
            ariaLabel="Main views"
            size="md"
            className="max-sm:[&_button]:px-2"
          />

          <PixelButton variant="primary" size="sm" onClick={handleNewGame}>
            <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">New Game</span>
          </PixelButton>
        </div>
      </div>
    </header>
  )
}
