import { Gamepad, Home, Plus } from 'pixelarticons/react'
import logo from '../../assets/imgs/logo.png'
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
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-2.5 px-4 py-3 sm:flex-row sm:justify-between sm:gap-3 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => handleViewChange('dashboard')}
          aria-label="Save Point — go to Dashboard"
          className="flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg"
        >
          <img
            src={logo}
            alt="Save Point"
            className="h-11 w-auto shrink-0 sm:h-12"
          />
        </button>

        <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-end sm:gap-3">
          <SegmentedControl
            options={VIEW_OPTIONS}
            value={activeView}
            onChange={handleViewChange}
            ariaLabel="Main views"
            size="md"
          />

          <PixelButton
            variant="primary"
            size="sm"
            onClick={handleNewGame}
            className="shrink-0"
          >
            <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>New Game</span>
          </PixelButton>
        </div>
      </div>
    </header>
  )
}
