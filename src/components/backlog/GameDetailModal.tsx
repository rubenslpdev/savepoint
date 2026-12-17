import { Trophy } from 'pixelarticons/react'
import type { Game } from '../../types/game'
import { calculateGameXP, XP_RULES } from '../../utils/gamification'
import { cx } from '../../utils/cx'
import { CoverImage, PixelBadge, PixelButton, PixelModal } from '../ui'
import { PixelHeartRating } from './PixelHeartRating'

export interface GameDetailModalProps {
  game: Game | null
  onClose: () => void
  onEdit: (game: Game) => void
}

function formatCompletionDate(value: string): string {
  const [year, month, day] = value.split('-').map(Number)
  if (!year || !month || !day) return value

  const date = new Date(Date.UTC(year, month - 1, day))
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date)
}

function DetailItem({
  label,
  value,
  valueClassName,
}: {
  label: string
  value: string | number
  valueClassName: string
}) {
  return (
    <div className="rounded-lg border border-line bg-bg-main/60 p-2.5">
      <dt className="font-pixel text-[11px] uppercase leading-relaxed tracking-wide text-text-dim">
        {label}
      </dt>
      <dd className={cx('mt-1.5', valueClassName)}>{value}</dd>
    </div>
  )
}

function XpBreakdownItem({
  label,
  value,
  valueClassName,
  helper,
}: {
  label: string
  value: string
  valueClassName: string
  helper: string
}) {
  return (
    <div className="rounded-lg border border-line bg-bg-main/60 p-3">
      <p className="font-pixel text-[11px] uppercase leading-relaxed tracking-wide text-text-dim">
        {label}
      </p>
      <p className={cx('mt-1.5 font-pixel text-sm', valueClassName)}>
        {value}
      </p>
      <p className="mt-1 font-body text-[12px] text-text-dim">{helper}</p>
    </div>
  )
}

export function GameDetailModal({
  game,
  onClose,
  onEdit,
}: GameDetailModalProps) {
  const xp = game ? calculateGameXP(game) : null

  return (
    <PixelModal
      open={game !== null}
      onClose={onClose}
      title={game?.title ?? 'Game Details'}
      size="lg"
      footer={
        game ? (
          <PixelButton variant="primary" onClick={() => onEdit(game)}>
            Edit
          </PixelButton>
        ) : null
      }
    >
      {game && xp ? (
        <div className="flex flex-col gap-5">
          <div className="grid gap-5 sm:grid-cols-[160px_minmax(0,1fr)] md:grid-cols-[190px_minmax(0,1fr)]">
            <div>
              <div className="mx-auto aspect-[2/3] w-full max-w-[200px] overflow-hidden rounded-lg border border-line bg-bg-main shadow-pixel sm:mx-0">
                <CoverImage title={game.title} src={game.coverUrl} />
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-2 sm:justify-start">
                <PixelBadge variant="teal">{game.platform}</PixelBadge>
                {game.completed100Percent ? (
                  <PixelBadge variant="yellow">
                    <Trophy className="h-3 w-3" aria-hidden="true" />
                    100% / Platinum
                  </PixelBadge>
                ) : (
                  <PixelBadge variant="gray">Main Story</PixelBadge>
                )}
              </div>
            </div>

            <div className="flex min-w-0 flex-col gap-4">
              <div className="flex flex-wrap items-center gap-3 border-b border-line pb-3">
                <PixelHeartRating rating={game.rating} size="md" />
                <span className="font-body text-sm text-text-dim">
                  Completed {formatCompletionDate(game.completionDate)}
                </span>
              </div>

              <dl className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">
                <DetailItem
                  label="Release Year"
                  value={game.releaseYear}
                  valueClassName="font-pixel text-[12px] text-accent-yellow"
                />
                <DetailItem
                  label="Developer"
                  value={game.developer}
                  valueClassName="break-words font-body text-sm font-bold text-text-main"
                />
                <DetailItem
                  label="Hours Played"
                  value={`${game.hoursPlayed}h`}
                  valueClassName="font-pixel text-[12px] text-accent-green"
                />
                <DetailItem
                  label="Completed On"
                  value={formatCompletionDate(game.completionDate)}
                  valueClassName="font-body text-sm font-bold text-text-main"
                />
              </dl>

              <div>
                <p className="font-pixel text-[11px] uppercase leading-relaxed tracking-wide text-text-dim">
                  Genres
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {game.genres.map((genre) => (
                    <PixelBadge key={genre} variant="gold" size="sm">
                      {genre}
                    </PixelBadge>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-pixel text-[11px] uppercase leading-relaxed tracking-wide text-text-dim">
                  Personal Notes / Review
                </p>
                <blockquote className="mt-2 rounded-r-lg border-l-2 border-accent-yellow bg-bg-main/60 p-3 font-body text-sm italic leading-relaxed text-text-main/90">
                  {game.review?.trim()
                    ? game.review
                    : 'No personal notes recorded for this run.'}
                </blockquote>
              </div>
            </div>
          </div>

          <section
            aria-label="XP earned breakdown"
            className="border-t border-line pt-4"
          >
            <h3 className="font-pixel text-[12px] uppercase leading-relaxed tracking-wide text-accent-yellow sm:text-sm">
              XP Earned Breakdown
            </h3>
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              <XpBreakdownItem
                label="Base XP"
                value={`+${xp.baseXP} XP`}
                valueClassName="text-accent-green"
                helper="Game completed"
              />
              <XpBreakdownItem
                label="Hours Bonus"
                value={`+${xp.hoursBonus} XP`}
                valueClassName="text-accent-yellow"
                helper={`${xp.hoursBonus / XP_RULES.hoursBonusPerHour}h × ${XP_RULES.hoursBonusPerHour} XP`}
              />
              <XpBreakdownItem
                label="100% Bonus"
                value={`+${xp.completion100Bonus} XP`}
                valueClassName={
                  xp.completion100Bonus > 0
                    ? 'text-logo-yellow'
                    : 'text-text-dim'
                }
                helper={
                  game.completed100Percent
                    ? 'Full completion bonus'
                    : 'Not 100% completed'
                }
              />
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line bg-bg-main/60 px-3 py-2.5">
              <span className="font-pixel text-[12px] uppercase leading-none text-text-main">
                Total XP Earned
              </span>
              <span className="font-pixel text-base leading-none text-accent-yellow">
                +{xp.totalXP.toLocaleString()} XP
              </span>
            </div>
          </section>
        </div>
      ) : null}
    </PixelModal>
  )
}
