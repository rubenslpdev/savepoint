import {
  Gamepad,
  Home,
  Plus,
  Volume,
  VolumeX,
} from 'pixelarticons/react'
import type { ComponentType, SVGProps } from 'react'
import logo from '../../assets/imgs/logo.png'
import type { AppView } from '../../types/game'
import { playClick } from '../../utils/sound'
import { PixelButton } from '../ui'

export interface TopBarProps {
  activeView: AppView
  onViewChange: (view: AppView) => void
  onNewGame: () => void
  sfxEnabled: boolean
  onToggleSfx: () => void
}

interface NavTab {
  id: AppView
  label: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
}

const NAV_TABS: readonly NavTab[] = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'backlog', label: 'Backlog', icon: Gamepad },
]

export function TopBar({
  activeView,
  onViewChange,
  onNewGame,
  sfxEnabled,
  onToggleSfx,
}: TopBarProps) {
  const handleViewChange = (view: AppView) => {
    onViewChange(view)
    playClick()
  }

  const handleNewGame = () => {
    playClick()
    onNewGame()
  }

  return (
    <header className="sticky top-0 z-40 border-b-4 border-pixel-outline bg-bg-main/95">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-3 gap-y-3 px-4 py-3 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => handleViewChange('dashboard')}
          aria-label="Save Point — go to Dashboard"
          className="shrink-0 cursor-pointer rounded-none"
        >
          <img
            src={logo}
            alt="Save Point"
            className="pixelated h-auto w-24 sm:w-40 lg:w-48"
          />
        </button>

        <nav
          aria-label="Main views"
          className="order-3 flex w-full items-center gap-2 sm:order-none sm:ml-3 sm:w-auto"
        >
          {NAV_TABS.map(({ id, label, icon: Icon }) => {
            const isActive = activeView === id
            return (
              <PixelButton
                key={id}
                variant={isActive ? 'primary' : 'secondary'}
                size="sm"
                onClick={() => handleViewChange(id)}
                aria-current={isActive ? 'page' : undefined}
                className="flex-1 sm:flex-none"
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                {label}
              </PixelButton>
            )
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <PixelButton
            variant={sfxEnabled ? 'success' : 'secondary'}
            size="sm"
            onClick={onToggleSfx}
            aria-pressed={sfxEnabled}
            aria-label={`Sound effects: ${sfxEnabled ? 'on' : 'off'}`}
            title={sfxEnabled ? 'Mute 16-bit sound effects' : 'Enable 16-bit sound effects'}
          >
            {sfxEnabled ? (
              <Volume className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <VolumeX className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            SFX: {sfxEnabled ? 'ON' : 'OFF'}
          </PixelButton>

          <PixelButton
            variant="primary"
            size="sm"
            onClick={handleNewGame}
          >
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
