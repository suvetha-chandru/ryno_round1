import { ArrowDownRight, ArrowUpRight, Minus } from 'lucide-react'
import { motion } from 'framer-motion'
import type { KpiDefinition, Period } from '../../data/ops'
import { formatChange, formatMetric } from '../../lib/format'
import { useCountUp } from '../../hooks/useCountUp'
import { useInView } from '../../hooks/useInView'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { InfoTip } from './InfoTip'
import { Sparkline } from './Sparkline'

interface DeliveryTimeline {
  matchSeconds: number
  pickupMinutes: number
  handoverMinutes: number
}

const periodComparison: Record<Period, string> = {
  today: 'vs yesterday',
  week: 'vs last week',
  month: 'vs last month',
}

export function KpiCard({
  kpi,
  period,
  featured = false,
  timeline,
}: {
  kpi: KpiDefinition
  period: Period
  featured?: boolean
  timeline?: DeliveryTimeline
}) {
  const current = kpi.periods[period]
  const { ref, hasBeenInView } = useInView<HTMLElement>('0px')
  const value = useCountUp(current.value, hasBeenInView)
  const reducedMotion = useReducedMotion()
  const change = current.previous === 0 ? 0 : (current.value - current.previous) / current.previous
  const improved = change === 0 || (kpi.higherIsBetter ? change > 0 : change < 0)
  const ChangeIcon = change === 0 ? Minus : change > 0 ? ArrowUpRight : ArrowDownRight
  const unitLabel =
    kpi.unit === 'deliveries' ? 'completed' : kpi.unit === 'rating' ? 'out of 5' : ''
  const isGauge = kpi.id === 'on-time' || kpi.id === 'utilisation'
  const gaugeProgress = Math.min(Math.max(current.value, 0), 100)

  return (
    <motion.article
      ref={ref}
      className={`kpi-card ${featured ? 'kpi-card-featured' : ''} kpi-card-${kpi.id}`}
      initial={{ opacity: 0, y: reducedMotion ? 0 : 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: reducedMotion ? 0.2 : 0.42 }}
    >
      <div className="kpi-card-top">
        <h3>{kpi.label}</h3>
        <InfoTip text={kpi.definition} />
      </div>
      <div className="kpi-card-main">
        <div className="kpi-value-row">
          <span className="kpi-value">{formatMetric(value, kpi.unit)}</span>
          {unitLabel && <span className="kpi-unit">{unitLabel}</span>}
        </div>
        {isGauge && (
          <svg className="kpi-gauge" viewBox="0 0 48 48" aria-hidden="true">
            <circle className="kpi-gauge-track" cx="24" cy="24" r="19" pathLength="100" />
            <motion.circle
              className="kpi-gauge-value"
              cx="24"
              cy="24"
              r="19"
              pathLength="100"
              strokeDasharray="100 100"
              initial={{ strokeDashoffset: reducedMotion ? 100 - gaugeProgress : 100 }}
              animate={{ strokeDashoffset: 100 - gaugeProgress }}
              transition={{ duration: reducedMotion ? 0.18 : 0.85, ease: 'easeOut' }}
            />
          </svg>
        )}
      </div>
      {timeline && (
        <div
          className="delivery-timeline"
          role="img"
          aria-label={`Typical journey: booking, match in ${timeline.matchSeconds} seconds, pickup in ${Math.round(timeline.pickupMinutes)} minutes, handover in ${Math.round(timeline.handoverMinutes)} minutes.`}
        >
          <div className="delivery-timeline-track" aria-hidden="true">
            <span />
          </div>
          <ol>
            <li>
              <strong>Booking</strong>
              <span>0m</span>
            </li>
            <li>
              <strong>Match</strong>
              <span>
                {timeline.matchSeconds < 60 ? '<1m' : `${Math.round(timeline.matchSeconds / 60)}m`}
              </span>
            </li>
            <li>
              <strong>Pickup</strong>
              <span>{Math.round(timeline.pickupMinutes)}m</span>
            </li>
            <li>
              <strong>Handover</strong>
              <span>{Math.round(timeline.handoverMinutes)}m</span>
            </li>
          </ol>
        </div>
      )}
      <div className="kpi-card-bottom">
        <motion.span
          key={`${period}-${change}`}
          className={`delta-chip ${improved ? 'delta-good' : 'delta-bad'}`}
          initial={{ opacity: 0, scale: reducedMotion ? 0.96 : 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reducedMotion ? 0.18 : 0.28, delay: reducedMotion ? 0 : 0.08 }}
        >
          <ChangeIcon size={14} aria-hidden="true" />
          <span>
            {formatChange(change * 100)} {periodComparison[period]}
          </span>
        </motion.span>
        <Sparkline values={current.spark} />
      </div>
    </motion.article>
  )
}
