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
      const genreHours = getHoursByGenre(games)
      return {
        kpis: getDashboardKPIs(games, genreHours),
        genreHours,
        yearlyCompletions: getCompletionsByYear(games),
        monthlyCompletions: getCompletionsByMonth(games),
        badges: evaluateBadges(games),
      }
    }, [profile.games])

  return (
    <div className="flex flex-col gap-5 sm:gap-6">
      <PlayerStatusCard profile={profile} />
      <KpiGrid kpis={kpis} />
      <DashboardCharts
        genreHours={genreHours}
        yearlyCompletions={yearlyCompletions}
        monthlyCompletions={monthlyCompletions}
      />
      <BadgesShowcase badges={badges} />
    </div>
  )
}
