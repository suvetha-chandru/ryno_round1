import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { DeliveryPoint } from '../../data/ops'
import { formatCompact } from '../../lib/format'
import { useChartAnimation } from '../../hooks/useChartAnimation'
import { ChartCard } from './ChartCard'
import { ChartTable } from './ChartTable'
import { ChartTooltip } from './ChartTooltip'

export default function DeliveriesChart({ data }: { data: DeliveryPoint[] }) {
  const { ref, animate } = useChartAnimation()
  const summary = `${data.map((point) => `${point.label}: ${point.deliveries}`).join('; ')} deliveries.`

  return (
    <ChartCard
      title="Deliveries over time"
      caption="Completed handovers during this period."
      summary={summary}
    >
      <div className="chart-plot" ref={ref}>
        <ResponsiveContainer width="100%" height="100%" aria-hidden="true">
          <AreaChart data={data} margin={{ top: 10, right: 8, left: -18, bottom: 0 }}>
            <defs>
              <linearGradient id="deliveryFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.28} />
                <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="var(--chart-grid)" vertical={false} />
            <XAxis
              dataKey="label"
              tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
              tickLine={false}
              axisLine={false}
              minTickGap={18}
            />
            <YAxis
              tick={{ fill: 'var(--text-muted)', fontSize: 10 }}
              tickLine={false}
              axisLine={false}
              tickFormatter={formatCompact}
              width={48}
            />
            <Tooltip content={<ChartTooltip />} />
            <Area
              type="monotone"
              dataKey="deliveries"
              name="Deliveries"
              stroke="var(--chart-1)"
              strokeWidth={2.5}
              fill="url(#deliveryFill)"
              isAnimationActive={animate}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <ChartTable
        label="Deliveries over time"
        headings={['Time', 'Completed deliveries']}
        rows={data.map((point) => [point.label, point.deliveries])}
      />
    </ChartCard>
  )
}
