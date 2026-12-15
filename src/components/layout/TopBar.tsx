import { Plus } from 'pixelarticons/react'
import logo from '../../assets/imgs/logo.png'
import { playClick } from '../../utils/sound'
import { PixelButton } from '../ui'

export interface TopBarProps {
  onDashboard: () => void
  onNewGame: () => void
}

export function TopBar({ onDashboard, onNewGame }: TopBarProps) {
  const handleLogoClick = () => {
    playClick()
    onDashboard()
  }

  const handleNewGame = () => {
    playClick()
    onNewGame()
  }

  return (
    <header className="sticky top-0 z-40 bg-surface-purple">
      <div className="relative mx-auto flex max-w-7xl items-center justify-center px-4 py-3 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={handleLogoClick}
          aria-label="Save Point — go to Dashboard"
          className="shrink-0 cursor-pointer rounded-none"
        >
          <img
            src={logo}
            alt="Save Point"
            className="pixelated h-auto w-28 sm:w-56 lg:w-64"
          />
        </button>

        <div className="absolute right-4 top-1/2 -translate-y-1/2 sm:right-6 lg:right-8">
          <PixelButton variant="primary" size="sm" onClick={handleNewGame}>
            <Plus
              className="hidden h-4 w-4 shrink-0 sm:block"
              aria-hidden="true"
            />
            <span>
              <span className="sm:hidden" aria-hidden="true">
                +{' '}
              </span>
              New Game
            </span>
          </PixelButton>
        </div>
      </div>
    </header>
  )
}
