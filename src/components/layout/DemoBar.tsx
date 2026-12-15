import { Refresh } from 'pixelarticons/react'
import type { PlayerProfile } from '../../types/game'
import { playClick, playSelect } from '../../utils/sound'
import { PixelButton } from '../ui'

export interface DemoBarProps {
  profiles: PlayerProfile[]
  activeProfileId: string
  onProfileChange: (profileId: string) => void
  onReset: () => void
}

export function DemoBar({
  profiles,
  activeProfileId,
  onProfileChange,
  onReset,
}: DemoBarProps) {
  const activeProfile =
    profiles.find((profile) => profile.id === activeProfileId) ?? profiles[0]

  const handleProfileClick = (profileId: string) => {
    if (profileId === activeProfileId) {
      playClick()
      return
    }
    playSelect()
    onProfileChange(profileId)
  }

  const handleReset = () => {
    playClick()
    onReset()
  }

  return (
    <section
      aria-label="Demo controls"
      className="border-b-4 border-pixel-outline bg-bg-content"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-3 gap-y-2 px-4 py-2.5 sm:px-6 lg:px-8">
        <span className="font-pixel text-[8px] uppercase leading-none text-accent-yellow">
          Profile:
        </span>

        <div
          role="group"
          aria-label="Select demo profile"
          className="flex flex-wrap items-center gap-2"
        >
          {profiles.map((profile) => {
            const isActive = profile.id === activeProfileId
            return (
              <button
                key={profile.id}
                type="button"
                onClick={() => handleProfileClick(profile.id)}
                aria-pressed={isActive}
                title={profile.tagline}
                className={[
                  'pixel-press inline-flex cursor-pointer items-center gap-1.5 rounded-none border-2 border-pixel-outline px-2 py-1.5 font-pixel text-[8px] uppercase leading-none tracking-wide',
                  'active:translate-x-[2px] active:translate-y-[2px] active:shadow-none sm:text-[9px]',
                  isActive
                    ? 'bg-accent-green text-pixel-outline shadow-pixel-sm'
                    : 'bg-surface-purple text-text-main shadow-pixel-sm hover:bg-surface-light hover:text-pixel-outline',
                ].join(' ')}
              >
                <img
                  src={profile.avatar}
                  alt=""
                  className="pixelated h-4 w-4 shrink-0 border border-pixel-outline"
                />
                {profile.name}
              </button>
            )
          })}
        </div>

        <span className="hidden min-w-0 flex-1 truncate font-body text-[10px] text-text-main/80 lg:block">
          {activeProfile?.tagline}
        </span>

        <PixelButton
          variant="danger"
          size="sm"
          onClick={handleReset}
          className="ml-auto"
          title="Restore the initial mock data"
        >
          <Refresh className="h-4 w-4 shrink-0" aria-hidden="true" />
          Reset
        </PixelButton>
      </div>
    </section>
  )
}
