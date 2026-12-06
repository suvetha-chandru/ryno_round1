import { motion } from 'framer-motion'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export function Sparkline({ values }: { values: number[] }) {
  const reducedMotion = useReducedMotion()
  const min = Math.min(...values)
  const max = Math.max(...values)
  const range = max - min || 1
  const points = values
    .map((value, index) => {
      const x = (index / Math.max(values.length - 1, 1)) * 100
      const y = 30 - ((value - min) / range) * 24
      return `${x},${y}`
    })
    .join(' ')

  return (
    <svg
      className="kpi-sparkline"
      viewBox="0 0 100 34"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <motion.polyline
        points={points}
        fill="none"
        stroke="var(--chart-1)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0.45 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: reducedMotion ? 0.2 : 0.85, ease: 'easeOut' }}
      />
      <circle
        cx={points.split(' ').at(-1)?.split(',')[0]}
        cy={points.split(' ').at(-1)?.split(',')[1]}
        r="3"
        fill="var(--chart-2)"
      />
    </svg>
  )
}
