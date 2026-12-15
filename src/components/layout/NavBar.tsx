import { Gamepad, Home, Refresh } from 'pixelarticons/react'
import type { ComponentType, SVGProps } from 'react'
import type { AppView } from '../../types/game'
import { playClick } from '../../utils/sound'
import { PixelButton } from '../ui'

export interface NavBarProps {
  activeView: AppView
  onViewChange: (view: AppView) => void
  onReset: () => void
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

export function NavBar({ activeView, onViewChange, onReset }: NavBarProps) {
  const handleViewChange = (view: AppView) => {
    onViewChange(view)
    playClick()
  }

  const handleReset = () => {
    playClick()
    onReset()
  }

  return (
    <section aria-label="View navigation" className="bg-surface-purple">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 py-2.5 sm:px-6 lg:px-8">
        <PixelButton
          variant="danger"
          size="sm"
          onClick={handleReset}
          title="Restore the initial mock data"
        >
          <Refresh className="h-4 w-4 shrink-0" aria-hidden="true" />
          Reset
        </PixelButton>

        <nav
          aria-label="Main views"
          className="flex flex-1 items-center justify-end gap-2 sm:flex-none"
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
      </div>
    </section>
  )
}
