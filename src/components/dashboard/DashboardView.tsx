import { useMemo } from 'react'
import type { PlayerProfile } from '../../types/game'
import {
  evaluateBadges,
  getCompletionsByMonth,
  getCompletionsByYear,
  getDashboardKPIs,
  getHoursByGenre,
} from '../../utils/gamification'
import { BadgesShowcase } from './BadgesShowcase'
import { DashboardCharts } from './DashboardCharts'
import { KpiGrid } from './KpiGrid'
import { PlayerStatusCard } from './PlayerStatusCard'

export interface DashboardViewProps {
  profile: PlayerProfile
}

export function DashboardView({ profile }: DashboardViewProps) {
  const { kpis, genreHours, yearlyCompletions, monthlyCompletions, badges } =
    useMemo(() => {
      const games = profile.games
      return {
        kpis: getDashboardKPIs(games),
        genreHours: getHoursByGenre(games),
        yearlyCompletions: getCompletionsByYear(games),
        monthlyCompletions: getCompletionsByMonth(games),
        badges: evaluateBadges(games),
      }
    }, [profile.games])

  return (
    <div className="grid gap-5 sm:gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start xl:grid-cols-[minmax(0,1fr)_360px]">
      <div className="flex min-w-0 flex-col gap-5 sm:gap-6">
        <PlayerStatusCard profile={profile} />
        <KpiGrid kpis={kpis} />
        <DashboardCharts
          genreHours={genreHours}
          yearlyCompletions={yearlyCompletions}
          monthlyCompletions={monthlyCompletions}
        />
      </div>

      <div className="min-w-0">
        <BadgesShowcase badges={badges} />
      </div>
    </div>
  )
}
