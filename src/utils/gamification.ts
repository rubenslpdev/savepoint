import type {
  Badge,
  BadgeProgress,
  DashboardKPIs,
  Game,
  Genre,
  GenreHoursDatum,
  LevelProgress,
  MonthCompletionDatum,
  XPBreakdown,
  YearCompletionDatum,
} from '../types/game'

export const XP_RULES = {
  baseGame: 100,
  hoursBonusPerHour: 10,
  completion100Bonus: 200,
} as const

const HOURS_PER_LEVEL_BASE = 500
const HOURS_PER_LEVEL_STEP = 100

const MONTH_LABELS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const

/** Clamp an arbitrary number to a finite, non-negative value. */
function sanitizeHours(hours: number): number {
  if (!Number.isFinite(hours) || hours < 0) return 0
  return Math.floor(hours)
}

/**
 * Pure XP calculation for a single completed game.
 * totalXP = baseXP + hoursBonus + completion100Bonus
 */
export function calculateGameXP(
  game: Pick<Game, 'hoursPlayed' | 'completed100Percent'>,
): XPBreakdown {
  const baseXP = XP_RULES.baseGame
  const hoursBonus = sanitizeHours(game.hoursPlayed) * XP_RULES.hoursBonusPerHour
  const completion100Bonus = game.completed100Percent
    ? XP_RULES.completion100Bonus
    : 0

  return {
    baseXP,
    hoursBonus,
    completion100Bonus,
    totalXP: baseXP + hoursBonus + completion100Bonus,
  }
}

/** Sum the total XP earned across a list of games. */
export function calculateTotalXP(games: readonly Game[]): number {
  return games.reduce((total, game) => total + calculateGameXP(game).totalXP, 0)
}

/**
 * XP required to advance from `level` to `level + 1`.
 * Level 1 → 2 costs 500 XP, then each step grows by 100 XP.
 */
export function getXPForNextLevel(level: number): number {
  const safeLevel = Math.max(1, Math.floor(level))
  return HOURS_PER_LEVEL_BASE + (safeLevel - 1) * HOURS_PER_LEVEL_STEP
}

/** Cumulative total XP required to reach the start of the given level. */
export function getXPForLevel(level: number): number {
  const completedLevels = Math.max(0, Math.floor(level) - 1)
  return (
    HOURS_PER_LEVEL_BASE * completedLevels +
    (HOURS_PER_LEVEL_STEP * completedLevels * (completedLevels - 1)) / 2
  )
}

/** Derive the current level from a cumulative XP total. */
export function calculateLevelFromXP(totalXP: number): number {
  const safeXP = Number.isFinite(totalXP) ? Math.max(0, totalXP) : 0
  let level = 1
  let remaining = safeXP

  while (remaining >= getXPForNextLevel(level)) {
    remaining -= getXPForNextLevel(level)
    level += 1
  }

  return level
}

const RANK_TITLES: ReadonlyArray<{ minLevel: number; title: string }> = [
  { minLevel: 16, title: 'Save Point Master' },
  { minLevel: 13, title: 'Completionist Legend' },
  { minLevel: 10, title: 'Retro Veteran' },
  { minLevel: 7, title: 'Achievement Hunter' },
  { minLevel: 5, title: 'Quest Seeker' },
  { minLevel: 3, title: 'Pixel Adventurer' },
  { minLevel: 1, title: 'Rookie Player' },
]

/** Rank title associated with a level. */
export function getRankTitle(level: number): string {
  const safeLevel = Math.max(1, Math.floor(level))
  const rank = RANK_TITLES.find(({ minLevel }) => safeLevel >= minLevel)
  return rank?.title ?? 'Rookie Player'
}

/** Complete level/XP progress snapshot used by the player status card. */
export function getLevelProgress(totalXP: number): LevelProgress {
  const safeXP = Number.isFinite(totalXP) ? Math.max(0, Math.floor(totalXP)) : 0
  const level = calculateLevelFromXP(safeXP)
  const levelStartXP = getXPForLevel(level)
  const xpForNextLevel = getXPForNextLevel(level)
  const nextLevelXP = levelStartXP + xpForNextLevel
  const xpIntoLevel = safeXP - levelStartXP
  const ratio = xpForNextLevel > 0 ? xpIntoLevel / xpForNextLevel : 0

  return {
    level,
    totalXP: safeXP,
    levelStartXP,
    nextLevelXP,
    xpIntoLevel,
    xpForNextLevel,
    xpToNextLevel: Math.max(0, nextLevelXP - safeXP),
    progress: Math.min(1, Math.max(0, ratio)),
    rankTitle: getRankTitle(level),
  }
}

/** Total hours played across all games, rounded to one decimal. */
export function getTotalHours(games: readonly Game[]): number {
  const total = games.reduce(
    (sum, game) => sum + (Number.isFinite(game.hoursPlayed) ? Math.max(0, game.hoursPlayed) : 0),
    0,
  )
  return Math.round(total * 10) / 10
}

/** Hours played grouped by genre (a game with multiple genres counts toward each). */
export function getHoursByGenre(games: readonly Game[]): GenreHoursDatum[] {
  const byGenre = new Map<Genre, { hours: number; games: number }>()

  for (const game of games) {
    const hours = Number.isFinite(game.hoursPlayed)
      ? Math.max(0, game.hoursPlayed)
      : 0
    for (const genre of game.genres) {
      const entry = byGenre.get(genre) ?? { hours: 0, games: 0 }
      entry.hours += hours
      entry.games += 1
      byGenre.set(genre, entry)
    }
  }

  return [...byGenre.entries()]
    .map(([genre, { hours, games: gameCount }]) => ({
      genre,
      hours: Math.round(hours * 10) / 10,
      games: gameCount,
    }))
    .sort((a, b) => b.hours - a.hours || a.genre.localeCompare(b.genre))
}

/**
 * Favorite genre by total hours played. Ties break by game count, then
 * alphabetically for deterministic results.
 */
export function getFavoriteGenre(games: readonly Game[]): Genre | null {
  const series = getHoursByGenre(games)
  if (series.length === 0) return null

  const sorted = [...series].sort(
    (a, b) =>
      b.hours - a.hours ||
      b.games - a.games ||
      a.genre.localeCompare(b.genre),
  )
  return sorted[0].genre
}

/** Number of games completed per completion year, ascending. */
export function getCompletionsByYear(
  games: readonly Game[],
): YearCompletionDatum[] {
  const byYear = new Map<number, { count: number; hours: number }>()

  for (const game of games) {
    const date = parseCompletionDate(game.completionDate)
    if (!date) continue
    const entry = byYear.get(date.year) ?? { count: 0, hours: 0 }
    entry.count += 1
    entry.hours += Number.isFinite(game.hoursPlayed)
      ? Math.max(0, game.hoursPlayed)
      : 0
    byYear.set(date.year, entry)
  }

  return [...byYear.entries()]
    .map(([year, { count, hours }]) => ({
      year,
      count,
      hours: Math.round(hours * 10) / 10,
    }))
    .sort((a, b) => a.year - b.year)
}

/**
 * Completions by calendar month. When `year` is provided only games completed
 * in that year are counted; otherwise all years are aggregated. Always returns
 * all 12 months (Jan–Dec) so charts keep a stable axis.
 */
export function getCompletionsByMonth(
  games: readonly Game[],
  year?: number,
): MonthCompletionDatum[] {
  const counts = new Array<number>(12).fill(0)
  const hours = new Array<number>(12).fill(0)

  for (const game of games) {
    const date = parseCompletionDate(game.completionDate)
    if (!date) continue
    if (year !== undefined && date.year !== year) continue
    counts[date.monthIndex] += 1
    hours[date.monthIndex] += Number.isFinite(game.hoursPlayed)
      ? Math.max(0, game.hoursPlayed)
      : 0
  }

  return MONTH_LABELS.map((month, monthIndex) => ({
    month,
    monthIndex,
    count: counts[monthIndex],
    hours: Math.round(hours[monthIndex] * 10) / 10,
  }))
}

/** Aggregate KPI metrics for the dashboard. */
export function getDashboardKPIs(games: readonly Game[]): DashboardKPIs {
  const genreSeries = getHoursByGenre(games)
  const favoriteGenre = getFavoriteGenre(games)
  const favoriteEntry = genreSeries.find(
    (entry) => entry.genre === favoriteGenre,
  )

  return {
    totalGames: games.length,
    totalHours: getTotalHours(games),
    favoriteGenre,
    favoriteGenreHours: favoriteEntry?.hours ?? 0,
    completed100Count: games.filter((game) => game.completed100Percent).length,
    totalXP: calculateTotalXP(games),
  }
}

/** Badge catalog: 8 unlockable achievements with requirement copy. */
export const BADGES: readonly Badge[] = [
  {
    id: 'press-start',
    name: 'Press Start',
    description: 'The journey begins with a single completed game.',
    requirement: 'Complete 1 game',
    icon: 'gamepad',
    rarity: 'bronze',
  },
  {
    id: 'rpg-marathonist',
    name: 'RPG Marathonist',
    description: 'You have poured a serious quest log into role-playing epics.',
    requirement: 'Log 100+ hours in RPGs',
    icon: 'sword',
    rarity: 'gold',
  },
  {
    id: 'century-club',
    name: 'Century Club',
    description: 'One hundred hours of adventures are saved on the memory card.',
    requirement: 'Play 100+ total hours',
    icon: 'clock',
    rarity: 'silver',
  },
  {
    id: 'eclectic',
    name: 'Eclectic',
    description: 'Your taste spans far beyond a single genre.',
    requirement: 'Clear games in 4+ different genres',
    icon: 'sparkles',
    rarity: 'silver',
  },
  {
    id: 'perfectionist',
    name: 'Perfectionist',
    description: 'Nothing left uncollected, no achievement left locked.',
    requirement: 'Finish 3+ games at 100%',
    icon: 'trophy',
    rarity: 'gold',
  },
  {
    id: 'zero-backlog',
    name: 'Zero Backlog',
    description: 'Your pile of shame has been cleared to credits roll.',
    requirement: 'Complete 10+ games',
    icon: 'checklist',
    rarity: 'gold',
  },
  {
    id: 'five-star-fan',
    name: 'Five-Star Fan',
    description: 'Some games earn a permanent place in your hall of fame.',
    requirement: 'Give 5 hearts to 3+ games',
    icon: 'heart',
    rarity: 'silver',
  },
  {
    id: 'time-traveler',
    name: 'Time Traveler',
    description: 'You have visited games released across three different decades.',
    requirement: 'Complete games from 3+ release decades',
    icon: 'hourglass',
    rarity: 'bronze',
  },
]

function clampProgress(current: number, target: number): number {
  if (target <= 0) return 1
  return Math.min(1, Math.max(0, current / target))
}

/**
 * Evaluate every badge against a game list, returning unlock status and
 * requirement progress for both unlocked and locked badges.
 */
export function evaluateBadges(games: readonly Game[]): BadgeProgress[] {
  const totalGames = games.length
  const totalHours = getTotalHours(games)
  const rpgHours = getHoursByGenre(games).find(
    (entry) => entry.genre === 'RPG',
  )?.hours ?? 0
  const genreCount = new Set(games.flatMap((game) => game.genres)).size
  const perfectionistCount = games.filter(
    (game) => game.completed100Percent,
  ).length
  const fiveHeartCount = games.filter((game) => game.rating === 5).length
  const decades = new Set(
    games.map((game) => Math.floor(game.releaseYear / 10) * 10),
  ).size

  const results: Record<
    string,
    { current: number; target: number; unlocked: boolean; text: string }
  > = {
    'press-start': {
      current: totalGames,
      target: 1,
      unlocked: totalGames >= 1,
      text: `${totalGames} / 1 game`,
    },
    'rpg-marathonist': {
      current: rpgHours,
      target: 100,
      unlocked: rpgHours >= 100,
      text: `${formatNumber(Math.min(rpgHours, 100))} / 100 RPG hours`,
    },
    'century-club': {
      current: totalHours,
      target: 100,
      unlocked: totalHours >= 100,
      text: `${formatNumber(Math.min(totalHours, 100))} / 100 total hours`,
    },
    eclectic: {
      current: genreCount,
      target: 4,
      unlocked: genreCount >= 4,
      text: `${genreCount} / 4 genres`,
    },
    perfectionist: {
      current: perfectionistCount,
      target: 3,
      unlocked: perfectionistCount >= 3,
      text: `${perfectionistCount} / 3 games at 100%`,
    },
    'zero-backlog': {
      current: totalGames,
      target: 10,
      unlocked: totalGames >= 10,
      text: `${totalGames} / 10 games`,
    },
    'five-star-fan': {
      current: fiveHeartCount,
      target: 3,
      unlocked: fiveHeartCount >= 3,
      text: `${fiveHeartCount} / 3 five-heart games`,
    },
    'time-traveler': {
      current: decades,
      target: 3,
      unlocked: decades >= 3,
      text: `${decades} / 3 release decades`,
    },
  }

  return BADGES.map((badge) => {
    const result = results[badge.id]
    return {
      ...badge,
      unlocked: result.unlocked,
      progress: clampProgress(result.current, result.target),
      progressText: result.text,
    }
  })
}

function formatNumber(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(1)
}

function parseCompletionDate(
  value: string,
): { year: number; monthIndex: number } | null {
  if (!value) return null
  const match = /^(\d{4})-(\d{2})/.exec(value)
  if (!match) return null

  const year = Number(match[1])
  const month = Number(match[2])
  if (!Number.isFinite(year) || month < 1 || month > 12) return null

  return { year, monthIndex: month - 1 }
}
