import type { ComponentType, SVGProps } from 'react'
import {
  Clock,
  Gamepad,
  Heart,
  Hourglass,
  ListBox,
  Sparkles,
  Sword,
  Trophy,
} from 'pixelarticons/react'
import type { BadgeProgress, BadgeRarity } from '../../types/game'
import { PixelBadge, PixelCard } from '../ui'

export interface BadgesShowcaseProps {
  badges: BadgeProgress[]
}

const BADGE_ICONS: Record<
  string,
  ComponentType<SVGProps<SVGSVGElement>>
> = {
  checklist: ListBox,
  clock: Clock,
  gamepad: Gamepad,
  heart: Heart,
  hourglass: Hourglass,
  sparkles: Sparkles,
  sword: Sword,
  trophy: Trophy,
}

const RARITY_TONES: Record<BadgeRarity, string> = {
  bronze: 'bg-accent-coral text-pixel-outline',
  silver: 'bg-surface-light text-pixel-outline',
  gold: 'bg-accent-yellow text-pixel-outline',
}

export function BadgesShowcase({ badges }: BadgesShowcaseProps) {
  const unlockedCount = badges.filter((badge) => badge.unlocked).length

  return (
    <PixelCard variant="purple" padding="md" className="sm:p-5">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-pixel text-[10px] uppercase leading-relaxed text-accent-yellow sm:text-xs">
            Achievements
          </h2>
          <p className="mt-1.5 font-body text-[10px] leading-relaxed text-text-main/75">
            Hover or focus a badge to see its unlock requirement
          </p>
        </div>
        <PixelBadge variant={unlockedCount > 0 ? 'green' : 'gray'}>
          {unlockedCount} / {badges.length} Unlocked
        </PixelBadge>
      </div>

      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {badges.map((badge) => {
          const Icon = BADGE_ICONS[badge.icon] ?? Trophy
          const percent = Math.round(badge.progress * 100)
          const statusLabel = badge.unlocked ? 'Unlocked' : 'Locked'

          return (
            <li
              key={badge.id}
              tabIndex={0}
              title={badge.requirement}
              aria-label={`${badge.name}: ${statusLabel}. ${badge.requirement}. ${badge.progressText}`}
              className="group relative list-none focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent-yellow focus-visible:[&>div:first-child]:border-accent-yellow"
            >
              <div
                className={[
                  'flex h-full flex-col border-2 border-pixel-outline bg-bg-main p-3 shadow-pixel-sm',
                  badge.unlocked
                    ? ''
                    : 'opacity-60 grayscale transition-opacity group-hover:opacity-85 group-focus-within:opacity-85',
                ].join(' ')}
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center border-2 border-pixel-outline shadow-pixel-sm ${RARITY_TONES[badge.rarity]}`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-pixel text-[8px] uppercase leading-relaxed text-accent-yellow">
                      {badge.name}
                    </p>
                    <p className="mt-1 font-body text-[10px] leading-relaxed text-text-main/80">
                      {badge.description}
                    </p>
                  </div>
                </div>

                <div className="mt-auto pt-3">
                  <div className="flex items-center justify-between gap-2 font-body text-[9px] leading-none">
                    <span
                      className={
                        badge.unlocked ? 'text-accent-green' : 'text-text-dim'
                      }
                    >
                      {statusLabel}
                    </span>
                    <span className="text-text-dim">{badge.progressText}</span>
                  </div>
                  <div className="mt-1.5 h-2 w-full border-2 border-pixel-outline bg-surface-dark">
                    <div
                      className={`h-full ${
                        badge.unlocked ? 'bg-accent-green' : 'bg-surface-light'
                      }`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
              </div>

              <div
                role="tooltip"
                className="pointer-events-none absolute left-0 right-0 top-full z-30 mt-2 hidden border-2 border-pixel-outline bg-bg-main p-2 font-body text-[10px] leading-relaxed text-text-main shadow-pixel-sm group-hover:block group-focus-within:block"
              >
                <span className="block font-pixel text-[7px] uppercase leading-relaxed text-accent-yellow">
                  Requirement
                </span>
                <span className="mt-1 block">{badge.requirement}</span>
                {!badge.unlocked ? (
                  <span className="mt-1 block text-text-dim">
                    Progress: {badge.progressText}
                  </span>
                ) : null}
              </div>
            </li>
          )
        })}
      </ul>
    </PixelCard>
  )
}
