import { ChartCard } from './ChartCard'
import type { AreaPerformance } from '../../data/ops'
import { formatDuration, formatPercent } from '../../lib/format'

export function BengaluruHeatMap({ data }: { data: AreaPerformance[] }) {
  const summary = data
    .map(
      (area) =>
        `${area.area}: ${formatPercent(area.onTimeRate)} on time, ${formatDuration(area.matchTimeSeconds, 'seconds')} to match`,
    )
    .join('; ')

  return (
    <ChartCard
      title="Bengaluru area pulse"
      caption="Illustrative zone intensity by on-time handovers."
      summary={summary}
      className="heatmap-card"
    >
      <div className="heatmap-grid">
        {data.map((area) => {
          const level = area.onTimeRate >= 95 ? 'high' : area.onTimeRate >= 94 ? 'medium' : 'low'
          return (
            <button
              type="button"
              key={area.area}
              className={`heat-zone heat-zone-${level}`}
              title={`${area.area}: ${formatPercent(area.onTimeRate)} on time; ${formatDuration(area.matchTimeSeconds, 'seconds')} to match`}
              aria-label={`${area.area}, ${formatPercent(area.onTimeRate)} on time, ${formatDuration(area.matchTimeSeconds, 'seconds')} to match`}
            >
              <span>{area.area}</span>
              <strong>{formatPercent(area.onTimeRate)}</strong>
            </button>
          )
        })}
      </div>
      <p className="heatmap-note">Sample zone activity · focus or hover a block for area detail.</p>
    </ChartCard>
  )
}
