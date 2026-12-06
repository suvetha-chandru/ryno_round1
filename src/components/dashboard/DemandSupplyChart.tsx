import {
  Area,
  ComposedChart,
  CartesianGrid,
  Line,
  ReferenceArea,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { DemandPoint } from '../../data/ops'
import { useChartAnimation } from '../../hooks/useChartAnimation'
import { ChartCard } from './ChartCard'
import { ChartTable } from './ChartTable'
import { ChartTooltip } from './ChartTooltip'

export default function DemandSupplyChart({ data }: { data: DemandPoint[] }) {
  const { ref, animate } = useChartAnimation()
  const summary = data
    .map(
      (point) => `${point.hour}: ${point.demand} bookings, ${point.activeDrivers} drivers online`,
    )
    .join('; ')

  return (
    <ChartCard
      title="Demand and drivers"
      caption="Hourly bookings compared with drivers online."
      summary={summary}
    >
      <div className="chart-legend">
        <span>
          <i className="legend-indigo" /> Demand
        </span>
        <span>
          <i className="legend-mint" /> Drivers online
        </span>
        <span>
          <i className="legend-warn" /> Peak hours
        </span>
        <span>
          <i className="legend-over" /> Demand above supply
        </span>
      </div>
      <div className="chart-plot chart-plot-tall" ref={ref}>
        <ResponsiveContainer width="100%" height="100%" aria-hidden="true">
          <ComposedChart data={data} margin={{ top: 12, right: 8, left: -18, bottom: 0 }}>
            <CartesianGrid stroke="var(--chart-grid)" vertical={false} />
            <XAxis
              dataKey="hour"
              interval={5}
              tick={{ fill: 'var(--text-muted)', fontSize: 10 }}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              tick={{ fill: 'var(--text-muted)', fontSize: 10 }}
              tickLine={false}
              axisLine={false}
              width={38}
            />
            <ReferenceArea x1="07:00" x2="10:00" fill="var(--chart-3)" fillOpacity={0.1} />
            <ReferenceArea x1="16:00" x2="20:00" fill="var(--chart-3)" fillOpacity={0.1} />
            <ReferenceArea x1="08:00" x2="09:00" fill="var(--chart-4)" fillOpacity={0.12} />
            <ReferenceArea x1="17:00" x2="19:00" fill="var(--chart-4)" fillOpacity={0.12} />
            <Tooltip content={<ChartTooltip />} />
            <Area
              type="monotone"
              dataKey="demand"
              name="Bookings"
              stroke="var(--chart-1)"
              fill="var(--chart-1)"
              fillOpacity={0.12}
              strokeWidth={2}
              isAnimationActive={animate}
            />
            <Line
              type="monotone"
              dataKey="activeDrivers"
              name="Drivers online"
              stroke="var(--chart-2)"
              strokeWidth={2.5}
              dot={false}
              isAnimationActive={animate}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
      <ChartTable
        label="Hourly bookings and driver supply"
        headings={['Hour', 'Bookings', 'Drivers online']}
        rows={data.map((point) => [point.hour, point.demand, point.activeDrivers])}
      />
    </ChartCard>
  )
}
