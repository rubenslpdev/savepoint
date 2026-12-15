import { motion } from 'framer-motion'
import { calculateTotalXP, getLevelProgress } from '../../utils/gamification'
import type { PlayerProfile } from '../../types/game'
import { PixelCard } from '../ui'

export interface PlayerStatusCardProps {
  profile: PlayerProfile
}

export function PlayerStatusCard({ profile }: PlayerStatusCardProps) {
  const totalXP = calculateTotalXP(profile.games)
  const progress = getLevelProgress(totalXP)
  const progressPercent = Math.round(progress.progress * 100)

  return (
    <PixelCard
      variant="purple"
      padding="lg"
      className="border-bronze bg-surface-purple"
    >
      <div className="flex flex-col gap-7 lg:flex-row lg:items-center lg:gap-8">
        <div className="flex items-center gap-5 sm:gap-6">
          <div className="relative shrink-0">
            <div className="relative rounded-xl border-2 border-bronze bg-bg-main p-1.5 shadow-pixel">
              <div className="relative overflow-hidden rounded-lg border border-logo-yellow/50 bg-surface-teal">
                <img
                  src={profile.avatar}
                  alt={`${profile.playerName} pixel avatar`}
                  className="pixelated h-28 w-28 object-cover sm:h-32 sm:w-32"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-lg ring-1 ring-inset ring-bg-main/40"
                />
              </div>

              <span
                aria-hidden="true"
                className="absolute -left-1 -top-1 h-2 w-2 rotate-45 border border-bronze bg-accent-yellow"
              />
              <span
                aria-hidden="true"
                className="absolute -right-1 -top-1 h-2 w-2 rotate-45 border border-bronze bg-accent-yellow"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-1 -left-1 h-2 w-2 rotate-45 border border-bronze bg-accent-yellow"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-1 -right-1 h-2 w-2 rotate-45 border border-bronze bg-accent-yellow"
              />
              <span
                aria-hidden="true"
                className="absolute -top-2 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border border-bronze bg-accent-green"
              />
            </div>

            <span className="absolute -bottom-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-bronze bg-bg-main px-2.5 py-1 font-pixel text-[9px] leading-none tracking-wide text-accent-yellow shadow-pixel-sm">
              LVL {progress.level}
            </span>
          </div>

          <div className="min-w-0 pt-1">
            <span className="font-pixel text-[10px] uppercase leading-relaxed tracking-[0.16em] text-accent-green sm:text-xs">
              Player Status
            </span>
            <h2 className="mt-2 break-words font-pixel text-lg font-bold leading-tight tracking-wide text-text-main sm:text-2xl lg:text-3xl">
              {profile.playerName}
            </h2>
            <p className="mt-1.5 font-pixel text-[9px] leading-relaxed tracking-wide text-accent-yellow sm:text-[10px]">
              {progress.rankTitle}
            </p>
            <p className="mt-2 max-w-sm font-body text-[11px] leading-relaxed text-text-dim sm:text-xs">
              {profile.tagline}
            </p>
          </div>
        </div>

        <div className="min-w-0 flex-1 lg:border-l lg:border-line lg:pl-8">
          <div className="mb-3 flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
            <div>
              <p className="font-pixel text-[10px] uppercase leading-none tracking-[0.16em] text-text-dim sm:text-xs">
                Experience
              </p>
              <p className="mt-1.5 font-pixel text-xl leading-none text-accent-yellow sm:text-2xl">
                LVL {progress.level}
              </p>
            </div>
            <div className="text-right">
              <p className="font-pixel text-[9px] leading-relaxed text-text-main sm:text-[10px]">
                XP {progress.xpIntoLevel} / {progress.xpForNextLevel}
              </p>
              <p className="mt-1 font-body text-[10px] leading-none text-text-dim">
                Total {progress.totalXP.toLocaleString()} XP
              </p>
            </div>
          </div>

          <div
            role="progressbar"
            aria-label={`${profile.playerName} XP progress toward level ${progress.level + 1}`}
            aria-valuemin={0}
            aria-valuemax={progress.xpForNextLevel}
            aria-valuenow={progress.xpIntoLevel}
            aria-valuetext={`${progress.xpIntoLevel} of ${progress.xpForNextLevel} XP`}
            className="relative h-5 w-full overflow-hidden rounded-full border border-line bg-bg-main p-0.5 sm:h-6"
          >
            <motion.div
              key={profile.id}
              className="h-full rounded-full bg-accent-yellow"
              initial={{ width: 0 }}
              animate={{ width: `${progress.progress * 100}%` }}
              transition={{ duration: 0.65, ease: [0.2, 0, 0, 1] }}
            />
          </div>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 font-body text-[10px] leading-none text-text-dim">
            <span>{progressPercent}% to LVL {progress.level + 1}</span>
            <span>{progress.xpToNextLevel} XP to go</span>
          </div>
        </div>
      </div>
    </PixelCard>
  )
}
