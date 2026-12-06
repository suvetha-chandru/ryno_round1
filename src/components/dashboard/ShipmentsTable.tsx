import { useEffect, useRef, useState } from 'react'
import { AlertTriangle, CheckCircle2, CircleDot, Clock3, Pause, Play, Truck } from 'lucide-react'
import type { Shipment, ShipmentStatus } from '../../data/ops'
import { shipments as sampleShipments } from '../../data/ops'
import { formatDuration } from '../../lib/format'
import { useInterval } from '../../hooks/useInterval'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const statusDetails: Record<ShipmentStatus, { className: string; icon: typeof CircleDot }> = {
  Booked: { className: 'status-booked', icon: Clock3 },
  Matched: { className: 'status-matched', icon: CircleDot },
  'In transit': { className: 'status-transit', icon: Truck },
  Delivered: { className: 'status-delivered', icon: CheckCircle2 },
  Delayed: { className: 'status-delayed', icon: AlertTriangle },
}

const nextStatus: Record<ShipmentStatus, ShipmentStatus> = {
  Booked: 'Matched',
  Matched: 'In transit',
  'In transit': 'Delivered',
  Delivered: 'Booked',
  Delayed: 'In transit',
}

function StatusBadge({ status }: { status: ShipmentStatus }) {
  const Icon = statusDetails[status].icon
  return (
    <span className={`shipment-status ${statusDetails[status].className}`}>
      <Icon size={14} aria-hidden="true" />
      {status}
    </span>
  )
}

function Eta({ shipment }: { shipment: Shipment }) {
  return (
    <>
      {shipment.status === 'Delivered'
        ? 'Complete'
        : `~${formatDuration(shipment.etaMinutes, 'minutes')}`}
    </>
  )
}

export function ShipmentsTable({
  sectionInView,
  desktopLimit = 6,
  mobileLimit = 4,
}: {
  sectionInView: boolean
  desktopLimit?: number
  mobileLimit?: number
}) {
  const [rows, setRows] = useState(sampleShipments)
  const [paused, setPaused] = useState(false)
  const [pageVisible, setPageVisible] = useState(() => !document.hidden)
  const [highlightedId, setHighlightedId] = useState<string | null>(null)
  const highlightTimer = useRef<number | null>(null)
  const reducedMotion = useReducedMotion()
  const active = sectionInView && pageVisible && !paused && !reducedMotion
  const desktopRows = rows.slice(0, desktopLimit)
  const mobileRows = rows.slice(0, mobileLimit)

  useEffect(() => {
    const updateVisibility = () => setPageVisible(!document.hidden)
    document.addEventListener('visibilitychange', updateVisibility)
    return () => document.removeEventListener('visibilitychange', updateVisibility)
  }, [])

  useEffect(
    () => () => {
      if (highlightTimer.current !== null) window.clearTimeout(highlightTimer.current)
    },
    [],
  )

  useInterval(
    () => {
      const index = Math.floor(Math.random() * rows.length)
      const selected = rows[index]
      const next: Shipment = {
        ...selected,
        status: nextStatus[selected.status],
        etaMinutes: selected.status === 'Delivered' ? 24 : Math.max(0, selected.etaMinutes - 2),
      }
      setRows((current) => current.map((row, rowIndex) => (rowIndex === index ? next : row)))
      setHighlightedId(selected.id)
      if (highlightTimer.current !== null) window.clearTimeout(highlightTimer.current)
      highlightTimer.current = window.setTimeout(() => setHighlightedId(null), 1100)
    },
    active ? 4000 : null,
  )

  return (
    <section className="shipments-card" aria-labelledby="shipments-title">
      <header className="shipments-header">
        <div>
          <h3 id="shipments-title">Recent shipments</h3>
          <p>Illustrative trip activity, gently refreshed while in view.</p>
        </div>
        <button
          type="button"
          className="live-toggle"
          aria-pressed={paused}
          aria-label={paused ? 'Resume live updates' : 'Pause live updates'}
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
          {paused ? 'Resume updates' : 'Pause updates'}
        </button>
      </header>
      <div className="shipment-table-wrap">
        <table className="shipment-table">
          <thead>
            <tr>
              <th scope="col">ID</th>
              <th scope="col">Route</th>
              <th scope="col">Vehicle</th>
              <th scope="col">Status</th>
              <th scope="col">ETA</th>
            </tr>
          </thead>
          <tbody>
            {desktopRows.map((shipment) => (
              <tr
                key={shipment.id}
                className={highlightedId === shipment.id ? 'shipment-updated' : ''}
              >
                <td className="shipment-id">{shipment.id}</td>
                <td>{shipment.route}</td>
                <td>{shipment.vehicle}</td>
                <td>
                  <StatusBadge status={shipment.status} />
                </td>
                <td className="shipment-eta">
                  <Eta shipment={shipment} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="shipment-cards">
        {mobileRows.map((shipment) => (
          <article
            key={shipment.id}
            className={`shipment-mobile-card ${highlightedId === shipment.id ? 'shipment-updated' : ''}`}
          >
            <div className="shipment-mobile-head">
              <span className="shipment-id">{shipment.id}</span>
              <StatusBadge status={shipment.status} />
            </div>
            <p>{shipment.route}</p>
            <div className="shipment-mobile-foot">
              <span>{shipment.vehicle}</span>
              <strong>
                <Eta shipment={shipment} />
              </strong>
            </div>
          </article>
        ))}
      </div>
      <p className="shipment-note">Sample rows only. Statuses do not represent live deliveries.</p>
    </section>
  )
}
