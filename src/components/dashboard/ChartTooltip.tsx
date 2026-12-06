interface TooltipEntry {
  name?: string
  value?: string | number
  color?: string
  dataKey?: string
}

interface ChartTooltipProps {
  active?: boolean
  payload?: TooltipEntry[]
  label?: string | number
}

export function ChartTooltip({ active, payload, label }: ChartTooltipProps) {
  if (!active || !payload?.length) return null
  return (
    <div className="chart-tooltip">
      {label !== undefined && <strong>{label}</strong>}
      {payload.map((entry, index) => (
        <p key={`${entry.dataKey ?? entry.name ?? 'value'}-${index}`}>
          <span style={{ background: entry.color ?? 'var(--chart-1)' }} />
          {entry.name ?? entry.dataKey}: <b>{entry.value}</b>
        </p>
      ))}
    </div>
  )
}
