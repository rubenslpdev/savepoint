import { useState } from 'react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type {
  GenreHoursDatum,
  MonthCompletionDatum,
  YearCompletionDatum,
} from '../../types/game'
import { playSelect } from '../../utils/sound'
import { PixelButton, PixelCard } from '../ui'

export interface DashboardChartsProps {
  genreHours: GenreHoursDatum[]
  yearlyCompletions: YearCompletionDatum[]
  monthlyCompletions: MonthCompletionDatum[]
}

type TimelineMode = 'year' | 'month'

const FONT_MONO = '"JetBrains Mono", monospace'
const GENRE_BAR_COLORS = [
  '#fec736',
  '#9edd46',
  '#fc9979',
  '#ea676d',
  '#749493',
  '#bac9ce',
  '#ecc333',
]

const AXIS_TICK = {
  fill: '#bac9ce',
  fontSize: 10,
  fontFamily: FONT_MONO,
}

const TOOLTIP_STYLE = {
  backgroundColor: '#283c43',
  border: '2px solid #141a22',
  borderRadius: 0,
  boxShadow: '2px 2px 0 0 #141a22',
  fontFamily: FONT_MONO,
  fontSize: '11px',
  color: '#bac9ce',
}

const TOOLTIP_LABEL_STYLE = {
  color: '#fec736',
  fontFamily: '"Press Start 2P", monospace',
  fontSize: '8px',
  marginBottom: '4px',
}

function EmptyChartState({ message }: { message: string }) {
  return (
    <div className="flex h-full items-center justify-center border-2 border-dashed border-pixel-outline bg-bg-main/50 p-4 text-center">
      <p className="max-w-xs font-body text-xs leading-relaxed text-text-dim">
        {message}
      </p>
    </div>
  )
}

export function DashboardCharts({
  genreHours,
  yearlyCompletions,
  monthlyCompletions,
}: DashboardChartsProps) {
  const [timelineMode, setTimelineMode] = useState<TimelineMode>('year')

  const selectTimelineMode = (mode: TimelineMode) => {
    if (mode === timelineMode) return
    playSelect()
    setTimelineMode(mode)
  }

  return (
    <section aria-label="Dashboard charts" className="grid gap-5 lg:grid-cols-2">
      <PixelCard variant="teal" padding="md" className="flex min-w-0 flex-col">
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="font-pixel text-[10px] uppercase leading-relaxed text-accent-yellow sm:text-xs">
              Hours by Genre
            </h2>
            <p className="mt-1.5 font-body text-[10px] leading-relaxed text-text-main/75">
              Playtime distribution across every logged genre
            </p>
          </div>
          <span className="border-2 border-pixel-outline bg-bg-main px-2 py-1 font-pixel text-[8px] uppercase leading-none text-accent-green">
            {genreHours.length} Genres
          </span>
        </div>

        <div className="h-64 w-full sm:h-72">
          {genreHours.length === 0 ? (
            <EmptyChartState message="Complete a game to start mapping your genre playtime." />
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={genreHours}
                layout="vertical"
                margin={{ top: 4, right: 18, bottom: 4, left: 4 }}
                barCategoryGap={8}
              >
                <CartesianGrid
                  stroke="#141a22"
                  strokeOpacity={0.35}
                  horizontal={false}
                />
                <XAxis
                  type="number"
                  tick={AXIS_TICK}
                  axisLine={{ stroke: '#141a22', strokeWidth: 2 }}
                  tickLine={false}
                  allowDecimals={false}
                />
                <YAxis
                  type="category"
                  dataKey="genre"
                  width={92}
                  tick={AXIS_TICK}
                  axisLine={false}
                  tickLine={false}
                  interval={0}
                />
                <Tooltip
                  cursor={{ fill: 'rgba(254, 199, 54, 0.08)' }}
                  contentStyle={TOOLTIP_STYLE}
                  labelStyle={TOOLTIP_LABEL_STYLE}
                  itemStyle={{ color: '#bac9ce' }}
                  wrapperStyle={{ outline: 'none' }}
                  formatter={(value) => [`${value} h`, 'Hours']}
                />
                <Bar
                  dataKey="hours"
                  name="Hours"
                  maxBarSize={22}
                  isAnimationActive
                  animationDuration={650}
                >
                  {genreHours.map((entry, index) => (
                    <Cell
                      key={entry.genre}
                      fill={GENRE_BAR_COLORS[index % GENRE_BAR_COLORS.length]}
                      stroke="#141a22"
                      strokeWidth={2}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </PixelCard>

      <PixelCard variant="purple" padding="md" className="flex min-w-0 flex-col">
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="font-pixel text-[10px] uppercase leading-relaxed text-accent-yellow sm:text-xs">
              Completion Timeline
            </h2>
            <p className="mt-1.5 font-body text-[10px] leading-relaxed text-text-main/75">
              Games finished by{' '}
              {timelineMode === 'year' ? 'completion year' : 'calendar month'}
            </p>
          </div>

          <div
            role="group"
            aria-label="Completion timeline grouping"
            className="flex items-center gap-2"
          >
            <PixelButton
              variant={timelineMode === 'year' ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => selectTimelineMode('year')}
              aria-pressed={timelineMode === 'year'}
              className="px-2 py-2 text-[8px]"
            >
              By Year
            </PixelButton>
            <PixelButton
              variant={timelineMode === 'month' ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => selectTimelineMode('month')}
              aria-pressed={timelineMode === 'month'}
              className="px-2 py-2 text-[8px]"
            >
              By Month
            </PixelButton>
          </div>
        </div>

        <div className="h-64 w-full sm:h-72">
          {timelineMode === 'year' ? (
            yearlyCompletions.length === 0 ? (
              <EmptyChartState message="No completion dates yet. Finish a game to start the timeline." />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={yearlyCompletions}
                  margin={{ top: 8, right: 12, bottom: 4, left: -18 }}
                  barCategoryGap="24%"
                >
                  <CartesianGrid
                    stroke="#141a22"
                    strokeOpacity={0.35}
                    vertical={false}
                  />
                  <XAxis
                    dataKey="year"
                    tick={AXIS_TICK}
                    axisLine={{ stroke: '#141a22', strokeWidth: 2 }}
                    tickLine={false}
                  />
                  <YAxis
                    allowDecimals={false}
                    width={32}
                    tick={AXIS_TICK}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    cursor={{ fill: 'rgba(254, 199, 54, 0.08)' }}
                    contentStyle={TOOLTIP_STYLE}
                    labelStyle={TOOLTIP_LABEL_STYLE}
                    itemStyle={{ color: '#bac9ce' }}
                    wrapperStyle={{ outline: 'none' }}
                    labelFormatter={(label) => `Year ${label}`}
                    formatter={(value) => [`${value}`, 'Games']}
                  />
                  <Bar
                    dataKey="count"
                    name="Games"
                    maxBarSize={44}
                    isAnimationActive
                    animationDuration={650}
                  >
                    {yearlyCompletions.map((entry, index) => (
                      <Cell
                        key={entry.year}
                        fill={GENRE_BAR_COLORS[index % GENRE_BAR_COLORS.length]}
                        stroke="#141a22"
                        strokeWidth={2}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={monthlyCompletions}
                margin={{ top: 8, right: 12, bottom: 4, left: -18 }}
              >
                <defs>
                  <linearGradient
                    id="monthlyCompletionsFill"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#fec736" stopOpacity={0.55} />
                    <stop offset="100%" stopColor="#fec736" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  stroke="#141a22"
                  strokeOpacity={0.35}
                  vertical={false}
                />
                <XAxis
                  dataKey="month"
                  interval={0}
                  tick={{ ...AXIS_TICK, fontSize: 9 }}
                  axisLine={{ stroke: '#141a22', strokeWidth: 2 }}
                  tickLine={false}
                />
                <YAxis
                  allowDecimals={false}
                  width={32}
                  tick={AXIS_TICK}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ stroke: '#fec736', strokeWidth: 1 }}
                  contentStyle={TOOLTIP_STYLE}
                  labelStyle={TOOLTIP_LABEL_STYLE}
                  itemStyle={{ color: '#bac9ce' }}
                  wrapperStyle={{ outline: 'none' }}
                  formatter={(value) => [`${value}`, 'Games']}
                />
                <Area
                  type="stepAfter"
                  dataKey="count"
                  name="Games"
                  stroke="#fec736"
                  strokeWidth={2}
                  fill="url(#monthlyCompletionsFill)"
                  isAnimationActive
                  animationDuration={650}
                  dot={{
                    r: 2,
                    fill: '#fec736',
                    stroke: '#141a22',
                    strokeWidth: 1,
                  }}
                  activeDot={{ r: 4, fill: '#9edd46', stroke: '#141a22' }}
                />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>
      </PixelCard>
    </section>
  )
}
