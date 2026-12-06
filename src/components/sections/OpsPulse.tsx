import { lazy, Suspense, useRef, useState, type KeyboardEvent } from 'react'
import { Info } from 'lucide-react'
import { kpis, LAST_UPDATED, SAMPLE_DATA_NOTE, series, type Period } from '../../data/ops'
import { useInView } from '../../hooks/useInView'
import { formatMetric } from '../../lib/format'
import { KpiCard } from '../dashboard/KpiCard'
import { ShipmentsTable } from '../dashboard/ShipmentsTable'
import { InfoTip } from '../dashboard/InfoTip'
import type { AreaMetric } from '../dashboard/AreaPerformanceChart'
import './ops.css'

const DeliveriesChart = lazy(() => import('../dashboard/DeliveriesChart'))
const DemandSupplyChart = lazy(() => import('../dashboard/DemandSupplyChart'))
const VehicleMixChart = lazy(() => import('../dashboard/VehicleMixChart'))
const AreaPerformanceChart = lazy(() => import('../dashboard/AreaPerformanceChart'))
const BengaluruHeatMap = lazy(() =>
  import('../dashboard/BengaluruHeatMap').then((module) => ({
    default: module.BengaluruHeatMap,
  })),
)

const periods: { value: Period; label: string }[] = [
  { value: 'today', label: 'Today' },
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' },
]

const dashboardTabs = [
  { id: 'overview', label: 'Overview' },
  { id: 'areas', label: 'Areas' },
  { id: 'network', label: 'Network' },
  { id: 'live', label: 'Live' },
] as const

type DashboardTab = (typeof dashboardTabs)[number]['id']

function ChartSkeletons() {
  return (
    <div className="charts-grid" aria-hidden="true">
      <div className="chart-skeleton" />
      <div className="chart-skeleton" />
    </div>
  )
}

export function OpsPulse() {
  const [period, setPeriod] = useState<Period>('today')
  const [areaMetric, setAreaMetric] = useState<AreaMetric>('onTimeRate')
  const [activeTab, setActiveTab] = useState<DashboardTab>('overview')
  const { ref, inView, hasBeenInView } = useInView<HTMLElement>('180px')
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const currentSeries = series[period]
  const headlineKpis = kpis.slice(0, 4)
  const secondaryKpis = kpis.slice(4)
  const periodValue = (id: string) => kpis.find((kpi) => kpi.id === id)?.periods[period].value ?? 0
  const deliveryTimeline = {
    matchSeconds: periodValue('match-time'),
    pickupMinutes: periodValue('pickup-eta'),
    handoverMinutes: periodValue('delivery-time'),
  }

  const moveTab = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown')
      next = (index + 1) % dashboardTabs.length
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp')
      next = (index - 1 + dashboardTabs.length) % dashboardTabs.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = dashboardTabs.length - 1
    else return
    event.preventDefault()
    const tab = dashboardTabs[next].id
    setActiveTab(tab)
    tabRefs.current[next]?.focus()
  }

  return (
    <section
      ref={ref}
      id="ops-pulse"
      className="section shell ops-section"
      aria-labelledby="ops-title"
    >
      <header className="ops-header">
        <div className="ops-title-block">
          <p className="section-eyebrow">
            <span aria-hidden="true" />
            Ops Pulse
          </p>
          <h2 id="ops-title">A delivery network, at a glance</h2>
          <p className="ops-subtitle">A sample snapshot of delivery flow, capacity and service.</p>
        </div>
        <div className="ops-controls">
          <div className="ops-meta">
            <span className="sample-badge">Sample data</span>
            <span className="last-updated">
              Updated <strong>{LAST_UPDATED}</strong>
            </span>
          </div>
          <div className="period-control" role="radiogroup" aria-label="Dashboard period">
            {periods.map((option, index) => (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={period === option.value}
                tabIndex={period === option.value ? 0 : -1}
                className={period === option.value ? 'period-option selected' : 'period-option'}
                onClick={() => setPeriod(option.value)}
                onKeyDown={(event) => {
                  let next = index
                  if (event.key === 'ArrowRight' || event.key === 'ArrowDown')
                    next = (index + 1) % periods.length
                  else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp')
                    next = (index - 1 + periods.length) % periods.length
                  else if (event.key === 'Home') next = 0
                  else if (event.key === 'End') next = periods.length - 1
                  else return
                  event.preventDefault()
                  setPeriod(periods[next].value)
                  event.currentTarget.parentElement
                    ?.querySelectorAll<HTMLButtonElement>('[role="radio"]')
                    [next]?.focus()
                }}
              >
                {period === option.value && (
                  <span className="period-highlight" aria-hidden="true" />
                )}
                <span className="period-option-label">{option.label}</span>
              </button>
            ))}
          </div>
        </div>
      </header>
      <p className="sr-only">{SAMPLE_DATA_NOTE}</p>

      <div className="kpi-grid kpi-grid-headline">
        {headlineKpis.map((kpi) => (
          <KpiCard
            key={kpi.id}
            kpi={kpi}
            period={period}
            featured
            timeline={kpi.id === 'delivery-time' ? deliveryTimeline : undefined}
          />
        ))}
      </div>

      <div className="dashboard-tabs" role="tablist" aria-label="Operations dashboard views">
        {dashboardTabs.map((tab, index) => (
          <button
            key={tab.id}
            ref={(node) => {
              tabRefs.current[index] = node
            }}
            id={`ops-tab-${tab.id}`}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls={`ops-panel-${tab.id}`}
            tabIndex={activeTab === tab.id ? 0 : -1}
            className={activeTab === tab.id ? 'dashboard-tab is-active' : 'dashboard-tab'}
            onClick={() => setActiveTab(tab.id)}
            onKeyDown={(event) => moveTab(event, index)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div
        id={`ops-panel-${activeTab}`}
        className={`dashboard-tabpanel dashboard-panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`ops-tab-${activeTab}`}
        tabIndex={0}
      >
        {activeTab === 'overview' && (
          <Suspense fallback={<ChartSkeletons />}>
            {hasBeenInView ? (
              <div className="charts-grid">
                <DeliveriesChart data={currentSeries.deliveries} />
                <DemandSupplyChart data={currentSeries.demandSupply} />
              </div>
            ) : (
              <ChartSkeletons />
            )}
          </Suspense>
        )}
        {activeTab === 'areas' && (
          <Suspense fallback={<ChartSkeletons />}>
            {hasBeenInView ? (
              <div className="charts-grid">
                <AreaPerformanceChart
                  data={currentSeries.areas}
                  metric={areaMetric}
                  onMetricChange={setAreaMetric}
                />
                <BengaluruHeatMap data={currentSeries.areas} />
              </div>
            ) : (
              <ChartSkeletons />
            )}
          </Suspense>
        )}
        {activeTab === 'network' && (
          <div className="network-tab-grid">
            <Suspense fallback={<div className="chart-skeleton" aria-hidden="true" />}>
              {hasBeenInView ? (
                <VehicleMixChart data={currentSeries.vehicleMix} />
              ) : (
                <div className="chart-skeleton" aria-hidden="true" />
              )}
            </Suspense>
            <div className="secondary-kpi-strip" aria-label="Additional sample KPIs">
              {secondaryKpis.map((kpi) => (
                <article key={kpi.id} className="secondary-kpi">
                  <span>{kpi.label}</span>
                  <strong>{formatMetric(kpi.periods[period].value, kpi.unit)}</strong>
                  <InfoTip text={kpi.definition} />
                </article>
              ))}
            </div>
          </div>
        )}
        {activeTab === 'live' && (
          <ShipmentsTable sectionInView={inView} desktopLimit={6} mobileLimit={4} />
        )}
      </div>

      <details className="kpi-definitions">
        <summary>
          <Info size={15} aria-hidden="true" />
          KPI definitions
        </summary>
        <dl>
          {kpis.map((kpi) => (
            <div key={kpi.id}>
              <dt>{kpi.label}</dt>
              <dd>{kpi.definition}</dd>
            </div>
          ))}
        </dl>
      </details>
    </section>
  )
}
