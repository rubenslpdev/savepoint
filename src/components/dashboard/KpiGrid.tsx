import type { ComponentType, SVGProps } from 'react'
import { Clock, Crown, Gamepad, Trophy } from 'pixelarticons/react'
import type { DashboardKPIs } from '../../types/game'
import { PixelCard } from '../ui'

export interface KpiGridProps {
  kpis: DashboardKPIs
}

interface KpiItem {
  label: string
  value: string
  helper: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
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
      iconTone: 'bg-accent-green text-pixel-outline',
    },
    {
      label: 'Total Hours Played',
      value: formatHours(kpis.totalHours),
      helper: 'Playtime on the save file',
      icon: Clock,
      iconTone: 'bg-accent-yellow text-pixel-outline',
    },
    {
      label: 'Favorite Genre',
      value: favoriteGenre,
      helper: favoriteHelper,
      icon: Crown,
      iconTone: 'bg-accent-coral text-pixel-outline',
    },
    {
      label: '100% / Platinum Count',
      value: kpis.completed100Count.toLocaleString(),
      helper: 'Perfect runs completed',
      icon: Trophy,
      iconTone: 'bg-surface-light text-pixel-outline',
    },
  ]

  return (
    <section aria-label="Dashboard key metrics">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ label, value, helper, icon: Icon, iconTone }) => {
          const isLongValue = value.length > 8
          return (
            <PixelCard
              key={label}
              variant="dark"
              padding="md"
              className="flex flex-col gap-4 border-4"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="max-w-[10rem] font-pixel text-[8px] uppercase leading-relaxed text-text-dim sm:text-[9px]">
                  {label}
                </p>
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center border-2 border-pixel-outline shadow-pixel-sm ${iconTone}`}
                >
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
              </div>

              <div>
                <p
                  className={[
                    'break-words font-pixel leading-none text-accent-yellow',
                    isLongValue
                      ? 'text-sm leading-relaxed sm:text-base'
                      : 'text-xl sm:text-2xl',
                  ].join(' ')}
                >
                  {value}
                </p>
                <p className="mt-3 font-body text-[10px] leading-relaxed text-text-main/75">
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
