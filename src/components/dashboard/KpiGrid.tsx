import { BookOpen, Gamepad, Hourglass, Trophy } from 'pixelarticons/react'
import type { DashboardKPIs } from '../../types/game'
import type { IconComponent } from '../../types/ui'
import { cx } from '../../utils/cx'
import { PixelCard } from '../ui'

export interface KpiGridProps {
  kpis: DashboardKPIs
}

interface KpiItem {
  label: string
  value: string
  helper: string
  icon: IconComponent
  iconTone: string
}

function formatHours(hours: number): string {
  if (Number.isInteger(hours)) return hours.toLocaleString()
  return hours.toLocaleString(undefined, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  })
}

export function KpiGrid({ kpis }: KpiGridProps) {
  const favoriteGenre = kpis.favoriteGenre ?? '—'
  const favoriteHelper =
    kpis.favoriteGenre !== null
      ? `${formatHours(kpis.favoriteGenreHours)} hours logged`
      : 'Add a game to reveal it'

  const items: KpiItem[] = [
    {
      label: 'Total Completed Games',
      value: kpis.totalGames.toLocaleString(),
      helper: 'Credits rolled',
      icon: Gamepad,
      iconTone: 'border-accent-green/30 bg-accent-green/15 text-accent-green',
    },
    {
      label: 'Total Hours Played',
      value: formatHours(kpis.totalHours),
      helper: 'Playtime on the save file',
      icon: Hourglass,
      iconTone: 'border-accent-yellow/30 bg-accent-yellow/15 text-accent-yellow',
    },
    {
      label: '100% / Platinum Count',
      value: kpis.completed100Count.toLocaleString(),
      helper: 'Perfect runs completed',
      icon: Trophy,
      iconTone: 'border-logo-yellow/30 bg-logo-yellow/15 text-logo-yellow',
    },
    {
      label: 'Favorite Genre',
      value: favoriteGenre,
      helper: favoriteHelper,
      icon: BookOpen,
      iconTone: 'border-accent-red/30 bg-accent-red/15 text-accent-red',
    },
  ]

  return (
    <section aria-label="Dashboard key metrics">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        {items.map(({ label, value, helper, icon: Icon, iconTone }) => {
          const isLongValue = value.length > 8
          return (
            <PixelCard
              key={label}
              variant="dark"
              padding="none"
              borderClassName="border-2 border-line"
              className="flex flex-col gap-3 p-4"
            >
              <div className="flex items-start justify-between gap-2">
                <p className="font-pixel text-[12px] uppercase leading-relaxed tracking-wide text-text-dim">
                  {label}
                </p>
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${iconTone}`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>

              <div className="mt-auto">
                <p
                  className={cx(
                    'break-words font-pixel leading-none text-accent-yellow',
                    isLongValue
                      ? 'text-base leading-relaxed sm:text-lg'
                      : 'text-2xl sm:text-3xl',
                  )}
                >
                  {value}
                </p>
                <p className="mt-2 font-body text-[12px] leading-relaxed text-text-dim">
                  {helper}
                </p>
              </div>
            </PixelCard>
          )
        })}
      </div>
    </section>
  )
}
