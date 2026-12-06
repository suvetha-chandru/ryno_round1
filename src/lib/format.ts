import type { KpiUnit } from '../data/ops'

const numberFormatter = new Intl.NumberFormat('en-IN')
const compactFormatter = new Intl.NumberFormat('en-IN', {
  notation: 'compact',
  maximumFractionDigits: 1,
})

export function formatNumber(value: number) {
  return numberFormatter.format(value)
}

export function formatCompact(value: number) {
  return compactFormatter.format(value)
}

export function formatPercent(value: number, digits = 1) {
  return `${new Intl.NumberFormat('en-IN', { maximumFractionDigits: digits, minimumFractionDigits: digits }).format(value)}%`
}

export function formatDuration(value: number, unit: 'minutes' | 'seconds') {
  const formatted = new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: unit === 'minutes' ? 1 : 0,
  }).format(value)
  return `${formatted} ${unit === 'minutes' ? 'min' : 'sec'}`
}

export function formatMetric(value: number, unit: KpiUnit) {
  if (unit === 'deliveries') return formatNumber(Math.round(value))
  if (unit === 'percent') return formatPercent(value)
  if (unit === 'minutes') return formatDuration(value, 'minutes')
  if (unit === 'seconds') return formatDuration(value, 'seconds')
  return new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 2,
  }).format(value)
}

export function formatChange(value: number) {
  const sign = value > 0 ? '+' : value < 0 ? '−' : ''
  return `${sign}${formatPercent(Math.abs(value), 1)}`
}
