import { useId, type KeyboardEvent } from 'react'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { AreaPerformance } from '../../data/ops'
import { formatDuration, formatPercent } from '../../lib/format'
import { useChartAnimation } from '../../hooks/useChartAnimation'
import { ChartCard } from './ChartCard'
import { ChartTable } from './ChartTable'
import { ChartTooltip } from './ChartTooltip'

export type AreaMetric = 'onTimeRate' | 'matchTimeSeconds'

export default function AreaPerformanceChart({
  data,
  metric,
  onMetricChange,
}: {
  data: AreaPerformance[]
  metric: AreaMetric
  onMetricChange: (metric: AreaMetric) => void
}) {
  const { ref, animate } = useChartAnimation()
  const id = useId()
  const isRate = metric === 'onTimeRate'
  const key = isRate ? 'onTimeRate' : 'matchTimeSeconds'
  const summary = data
    .map(
      (area) =>
        `${area.area}: ${isRate ? formatPercent(area.onTimeRate) : formatDuration(area.matchTimeSeconds, 'seconds')}`,
    )
    .join('; ')
  const handleMetricKeyDown = (event: KeyboardEvent<HTMLButtonElement>, next: AreaMetric) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    onMetricChange(next)
    event.currentTarget.parentElement
      ?.querySelectorAll<HTMLButtonElement>('[role="radio"]')
      [next === 'onTimeRate' ? 0 : 1]?.focus()
  }
  const actions = (
    <div className="metric-switch" role="radiogroup" aria-label="Area performance metric">
      <button
        id={`${id}-rate`}
        type="button"
        role="radio"
        aria-checked={isRate}
        tabIndex={isRate ? 0 : -1}
        onKeyDown={(event) => handleMetricKeyDown(event, 'matchTimeSeconds')}
        onClick={() => onMetricChange('onTimeRate')}
      >
        On-time
      </button>
      <button
        id={`${id}-match`}
        type="button"
        role="radio"
        aria-checked={!isRate}
        tabIndex={!isRate ? 0 : -1}
        onKeyDown={(event) => handleMetricKeyDown(event, 'onTimeRate')}
        onClick={() => onMetricChange('matchTimeSeconds')}
      >
        Match time
      </button>
    </div>
  )

  return (
    <ChartCard
      title="Performance by area"
      caption={
        isRate
          ? 'Share handed over within the estimated window.'
          : 'Typical seconds to match a nearby driver.'
      }
      summary={summary}
      actions={actions}
      className="area-chart-card"
    >
      <div className="chart-plot chart-plot-area" ref={ref}>
        <ResponsiveContainer width="100%" height="100%" aria-hidden="true">
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 2, right: 18, left: 0, bottom: 0 }}
          >
            <CartesianGrid stroke="var(--chart-grid)" horizontal={false} />
            <XAxis
              type="number"
              domain={isRate ? [85, 100] : [0, 'dataMax + 10']}
              tick={{ fill: 'var(--text-muted)', fontSize: 10 }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value: number) => (isRate ? `${value}%` : `${value}s`)}
            />
            <YAxis
              type="category"
              dataKey="area"
              width={94}
              tick={{ fill: 'var(--text-muted)', fontSize: 10 }}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip content={<ChartTooltip />} />
            <Bar
              dataKey={key}
              name={isRate ? 'On-time rate' : 'Match time'}
              fill="var(--chart-1)"
              radius={[0, 6, 6, 0]}
              barSize={15}
              isAnimationActive={animate}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <ChartTable
        label="Performance by Bengaluru area"
        headings={['Area', 'On-time rate', 'Booking-to-match time']}
        rows={data.map((area) => [
          area.area,
          formatPercent(area.onTimeRate),
          formatDuration(area.matchTimeSeconds, 'seconds'),
        ])}
      />
    </ChartCard>
  )
}
