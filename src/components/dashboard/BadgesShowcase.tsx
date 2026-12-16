import { useMemo, useState, type ComponentType, type SVGProps } from 'react'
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
import { playClick } from '../../utils/sound'
import { PixelBadge, PixelButton, PixelCard } from '../ui'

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
  bronze: 'border-bronze/40 bg-bronze/20 text-logo-yellow',
  silver: 'border-line-strong bg-text-dim/15 text-text-main',
  gold: 'border-accent-yellow/40 bg-accent-yellow/15 text-accent-yellow',
}

const PREVIEW_COUNT = 5

function sortBadgesLockedFirst(badges: BadgeProgress[]): BadgeProgress[] {
  return [...badges].sort(
    (first, second) => Number(first.unlocked) - Number(second.unlocked),
  )
}

export function BadgesShowcase({ badges }: BadgesShowcaseProps) {
  const [showAll, setShowAll] = useState(false)

  const { previewBadges, remainingBadges } = useMemo(() => {
    const orderedBadges = sortBadgesLockedFirst(badges)
    return {
      previewBadges: orderedBadges.slice(0, PREVIEW_COUNT),
      remainingBadges: orderedBadges.slice(PREVIEW_COUNT),
    }
  }, [badges])

  const visibleBadges = showAll
    ? [...previewBadges, ...remainingBadges]
    : previewBadges
  const unlockedCount = badges.filter((badge) => badge.unlocked).length

  const toggleShowAll = () => {
    playClick()
    setShowAll((previous) => !previous)
  }

  return (
    <PixelCard variant="purple" padding="md" className="sm:p-5">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-pixel text-sm uppercase leading-relaxed tracking-wide text-accent-yellow sm:text-base">
            Achievements
          </h2>
          <p className="mt-1.5 font-body text-[12px] leading-relaxed text-text-dim">
            Hover or focus a badge to see its unlock requirement
          </p>
        </div>
        <PixelBadge variant={unlockedCount > 0 ? 'green' : 'gray'}>
          {unlockedCount} / {badges.length} Unlocked
        </PixelBadge>
      </div>

      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {visibleBadges.map((badge) => {
          const Icon = BADGE_ICONS[badge.icon] ?? Trophy
          const percent = Math.round(badge.progress * 100)
          const statusLabel = badge.unlocked ? 'Unlocked' : 'Locked'

          return (
            <li
              key={badge.id}
              tabIndex={0}
              title={badge.requirement}
              aria-label={`${badge.name}: ${statusLabel}. ${badge.requirement}. ${badge.progressText}`}
              className="group relative list-none rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-yellow"
            >
              <div
                className={[
                  'flex h-full flex-col rounded-xl border p-3 transition-colors',
                  badge.unlocked
                    ? 'border-accent-green/55 bg-accent-green/[0.06]'
                    : 'border-line bg-bg-main/70',
                ].join(' ')}
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${RARITY_TONES[badge.rarity]}`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p
                        className={[
                          'font-pixel text-[11px] uppercase leading-relaxed tracking-wide',
                          badge.unlocked
                            ? 'text-logo-yellow'
                            : 'text-text-dim',
                        ].join(' ')}
                      >
                        {badge.name}
                      </p>
                      {badge.unlocked ? (
                        <span className="shrink-0 rounded-full border border-accent-green/40 px-1.5 py-0.5 font-pixel text-[10px] uppercase leading-none text-accent-green">
                          Unlocked
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-1 font-body text-[12px] leading-relaxed text-text-dim">
                      {badge.description}
                    </p>
                  </div>
                </div>

                <div className="mt-auto pt-3">
                  <div className="flex items-center justify-between gap-2 font-body text-[12px] leading-none">
                    <span
                      className={
                        badge.unlocked ? 'text-accent-green' : 'text-text-dim'
                      }
                    >
                      {statusLabel}
                    </span>
                    <span className="text-text-dim">{badge.progressText}</span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-bg-main">
                    <div
                      className={`h-full rounded-full ${
                        badge.unlocked ? 'bg-accent-green' : 'bg-bronze'
                      }`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
              </div>

              <div
                role="tooltip"
                className="pointer-events-none absolute left-0 right-0 top-full z-30 mt-2 hidden rounded-lg border border-line bg-bg-main p-2 font-body text-[12px] leading-relaxed text-text-main shadow-pixel group-hover:block group-focus-within:block"
              >
                <span className="block font-pixel text-[11px] uppercase leading-relaxed tracking-wide text-accent-yellow">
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

      {remainingBadges.length > 0 ? (
        <div className="mt-4 flex justify-center">
          <PixelButton
            variant="secondary"
            size="sm"
            aria-expanded={showAll}
            onClick={toggleShowAll}
          >
            {showAll ? 'Less' : 'More'}
          </PixelButton>
        </div>
      ) : null}
    </PixelCard>
  )
}
