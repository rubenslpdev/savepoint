import { motion } from 'framer-motion'
import { calculateTotalXP, getLevelProgress } from '../../utils/gamification'
import type { PlayerProfile } from '../../types/game'
import { PixelBadge, PixelCard } from '../ui'

export interface PlayerStatusCardProps {
  profile: PlayerProfile
}

function steppedEase(progress: number): number {
  return Math.floor(progress * 6) / 6
}

export function PlayerStatusCard({ profile }: PlayerStatusCardProps) {
  const totalXP = calculateTotalXP(profile.games)
  const progress = getLevelProgress(totalXP)
  const progressPercent = Math.round(progress.progress * 100)

  return (
    <PixelCard variant="purple" padding="lg">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-8">
        <div className="flex items-center gap-4 sm:gap-5">
          <div className="relative shrink-0">
            <img
              src={profile.avatar}
              alt={`${profile.playerName} pixel avatar`}
              className="pixelated h-24 w-24 border-4 border-pixel-outline bg-bg-main shadow-pixel sm:h-28 sm:w-28"
            />
            <span className="absolute -bottom-3 -right-3 border-2 border-pixel-outline bg-accent-yellow px-2 py-1.5 font-pixel text-[8px] leading-none text-pixel-outline shadow-pixel-sm sm:text-[9px]">
              LVL {progress.level}
            </span>
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-pixel text-[8px] uppercase leading-relaxed text-accent-green sm:text-[9px]">
                Player Status
              </span>
              <PixelBadge variant="yellow" size="sm">
                {profile.name}
              </PixelBadge>
            </div>
            <h2 className="mt-2 break-words font-pixel text-sm leading-relaxed text-text-main sm:text-base">
              {profile.playerName}
            </h2>
            <p className="mt-2 font-pixel text-[9px] leading-relaxed text-accent-yellow sm:text-[10px]">
              {progress.rankTitle}
            </p>
            <p className="mt-2 max-w-sm font-body text-[11px] leading-relaxed text-text-main/80 sm:text-xs">
              {profile.tagline}
            </p>
          </div>
        </div>

        <div className="min-w-0 flex-1 lg:border-l-2 lg:border-pixel-outline lg:pl-8">
          <div className="mb-3 flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
            <div>
              <p className="font-pixel text-[8px] uppercase leading-none text-text-dim">
                Experience
              </p>
              <p className="mt-1.5 font-pixel text-lg leading-none text-accent-yellow sm:text-xl">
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
            className="relative h-6 w-full overflow-hidden border-4 border-pixel-outline bg-bg-main shadow-pixel-sm sm:h-7"
          >
            <motion.div
              key={profile.id}
              className="relative h-full bg-accent-yellow"
              initial={{ width: 0 }}
              animate={{ width: `${progress.progress * 100}%` }}
              transition={{ duration: 0.65, ease: steppedEase }}
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent_0,transparent_10px,rgba(20,26,34,0.22)_10px,rgba(20,26,34,0.22)_12px)]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-white/25"
              />
            </motion.div>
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
