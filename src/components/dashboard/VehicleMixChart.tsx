import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import type { VehicleMixPoint } from '../../data/ops'
import { formatCompact } from '../../lib/format'
import { useChartAnimation } from '../../hooks/useChartAnimation'
import { ChartCard } from './ChartCard'
import { ChartTable } from './ChartTable'
import { ChartTooltip } from './ChartTooltip'

export default function VehicleMixChart({ data }: { data: VehicleMixPoint[] }) {
  const { ref, animate } = useChartAnimation()
  const total = data.reduce((sum, item) => sum + item.trips, 0)
  const summary = data.map((item) => `${item.name}: ${item.trips} trips`).join('; ')

  return (
    <ChartCard title="Vehicle mix" caption="Trips completed by vehicle type." summary={summary}>
      <div className="vehicle-mix-layout">
        <div className="donut-wrap chart-plot" ref={ref}>
          <ResponsiveContainer width="100%" height="100%" aria-hidden="true">
            <PieChart>
              <Pie
                data={data}
                dataKey="trips"
                nameKey="name"
                innerRadius="63%"
                outerRadius="84%"
                paddingAngle={3}
                stroke="var(--surface)"
                strokeWidth={3}
                isAnimationActive={animate}
              >
                {data.map((item) => (
                  <Cell key={item.name} fill={item.color} />
                ))}
              </Pie>
              <Tooltip content={<ChartTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="donut-total" aria-hidden="true">
            <strong>{formatCompact(total)}</strong>
            <span>trips</span>
          </div>
        </div>
        <ul className="vehicle-legend">
          {data.map((item) => (
            <li key={item.name}>
              <span style={{ background: item.color }} />
              {item.name}
              <b>{formatCompact(item.trips)}</b>
            </li>
          ))}
        </ul>
      </div>
      <ChartTable
        label="Trips by vehicle type"
        headings={['Vehicle', 'Trips']}
        rows={data.map((item) => [item.name, item.trips])}
      />
    </ChartCard>
  )
}
