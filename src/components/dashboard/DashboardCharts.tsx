import { useState } from 'react'
import {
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
import { PixelCard, SegmentedControl } from '../ui'

export interface DashboardChartsProps {
  genreHours: GenreHoursDatum[]
  yearlyCompletions: YearCompletionDatum[]
  monthlyCompletions: MonthCompletionDatum[]
}

type TimelineMode = 'year' | 'month'

const FONT_MONO = '"JetBrains Mono", monospace'
const TIMELINE_COLOR = '#4db18b'
const GENRE_BAR_COLORS = [
  '#f2bd49',
  '#4db18b',
  '#e96a55',
  '#937649',
  '#d5ba7c',
  '#838f9d',
  '#4db18b',
]

const TIMELINE_OPTIONS = [
  { value: 'year', label: 'By Year' },
  { value: 'month', label: 'By Month' },
] as const

const AXIS_TICK = {
  fill: '#838f9d',
  fontSize: 12,
  fontFamily: FONT_MONO,
}

const GRID_STROKE = '#2a3a4c'

const TOOLTIP_STYLE = {
  backgroundColor: '#121826',
  border: '1px solid #2a3a4c',
  borderRadius: 8,
  boxShadow: '0 12px 28px -16px rgba(5, 8, 14, 0.9)',
  fontFamily: FONT_MONO,
  fontSize: '13px',
  color: '#e8e6df',
}

const TOOLTIP_LABEL_STYLE = {
  color: '#f2bd49',
  fontFamily: '"Silkscreen", monospace',
  fontSize: '11px',
  marginBottom: '4px',
}

function EmptyChartState({ message }: { message: string }) {
  return (
    <div className="flex h-full items-center justify-center rounded-lg border border-dashed border-line bg-bg-main/50 p-4 text-center">
      <p className="max-w-xs font-body text-sm leading-relaxed text-text-dim">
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
    <section aria-label="Dashboard charts" className="grid gap-5 xl:grid-cols-2">
      <PixelCard variant="purple" padding="md" className="flex min-w-0 flex-col">
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="font-pixel text-sm uppercase leading-relaxed tracking-wide text-accent-yellow sm:text-base">
              Hours by Genre
            </h2>
            <p className="mt-1.5 font-body text-[12px] leading-relaxed text-text-dim">
              Playtime distribution across every logged genre
            </p>
          </div>
          <span className="rounded-full border border-accent-green/30 bg-accent-green/10 px-2.5 py-1 font-pixel text-[11px] uppercase leading-none text-accent-green">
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
                barCategoryGap={10}
              >
                <CartesianGrid
                  stroke={GRID_STROKE}
                  strokeOpacity={0.55}
                  horizontal={false}
                />
                <XAxis
                  type="number"
                  tick={AXIS_TICK}
                  axisLine={{ stroke: GRID_STROKE, strokeWidth: 1 }}
                  tickLine={false}
                  allowDecimals={false}
                />
                <YAxis
                  type="category"
                  dataKey="genre"
                  width={110}
                  tick={AXIS_TICK}
                  axisLine={false}
                  tickLine={false}
                  interval={0}
                />
                <Tooltip
                  cursor={{ fill: 'rgba(242, 189, 73, 0.06)' }}
                  contentStyle={TOOLTIP_STYLE}
                  labelStyle={TOOLTIP_LABEL_STYLE}
                  itemStyle={{ color: '#e8e6df' }}
                  wrapperStyle={{ outline: 'none' }}
                  formatter={(value) => [`${value} h`, 'Hours']}
                />
                <Bar
                  dataKey="hours"
                  name="Hours"
                  maxBarSize={18}
                  radius={[0, 6, 6, 0]}
                  isAnimationActive={false}
                >
                  {genreHours.map((entry, index) => (
                    <Cell
                      key={entry.genre}
                      fill={GENRE_BAR_COLORS[index % GENRE_BAR_COLORS.length]}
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
            <h2 className="font-pixel text-sm uppercase leading-relaxed tracking-wide text-accent-yellow sm:text-base">
              Completion Timeline
            </h2>
            <p className="mt-1.5 font-body text-[12px] leading-relaxed text-text-dim">
              Games finished by{' '}
              {timelineMode === 'year' ? 'completion year' : 'calendar month'}
            </p>
          </div>

          <SegmentedControl
            options={TIMELINE_OPTIONS}
            value={timelineMode}
            onChange={selectTimelineMode}
            ariaLabel="Completion timeline grouping"
            className="shrink-0"
          />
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
                    stroke={GRID_STROKE}
                    strokeOpacity={0.55}
                    vertical={false}
                  />
                  <XAxis
                    dataKey="year"
                    tick={AXIS_TICK}
                    axisLine={{ stroke: GRID_STROKE, strokeWidth: 1 }}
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
                    cursor={{ fill: 'rgba(77, 177, 139, 0.08)' }}
                    contentStyle={TOOLTIP_STYLE}
                    labelStyle={TOOLTIP_LABEL_STYLE}
                    itemStyle={{ color: '#e8e6df' }}
                    wrapperStyle={{ outline: 'none' }}
                    labelFormatter={(label) => `Year ${label}`}
                    formatter={(value) => [`${value}`, 'Games']}
                  />
                  <Bar
                    dataKey="count"
                    name="Games"
                    maxBarSize={48}
                    radius={[6, 6, 0, 0]}
                    fill={TIMELINE_COLOR}
                    isAnimationActive={false}
                  />
                </BarChart>
              </ResponsiveContainer>
            )
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={monthlyCompletions}
                margin={{ top: 8, right: 12, bottom: 4, left: -18 }}
                barCategoryGap="20%"
              >
                <CartesianGrid
                  stroke={GRID_STROKE}
                  strokeOpacity={0.55}
                  vertical={false}
                />
                <XAxis
                  dataKey="month"
                  interval={0}
                  tick={{ ...AXIS_TICK, fontSize: 10 }}
                  axisLine={{ stroke: GRID_STROKE, strokeWidth: 1 }}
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
                  cursor={{ fill: 'rgba(77, 177, 139, 0.08)' }}
                  contentStyle={TOOLTIP_STYLE}
                  labelStyle={TOOLTIP_LABEL_STYLE}
                  itemStyle={{ color: '#e8e6df' }}
                  wrapperStyle={{ outline: 'none' }}
                  formatter={(value) => [`${value}`, 'Games']}
                />
                <Bar
                  dataKey="count"
                  name="Games"
                  maxBarSize={24}
                  radius={[4, 4, 0, 0]}
                  fill={TIMELINE_COLOR}
                  isAnimationActive={false}
                />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </PixelCard>
    </section>
  )
}
