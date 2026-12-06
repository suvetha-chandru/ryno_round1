export type Period = 'today' | 'week' | 'month'
export type KpiUnit = 'deliveries' | 'percent' | 'minutes' | 'seconds' | 'rating'
export type ShipmentStatus = 'Booked' | 'Matched' | 'In transit' | 'Delivered' | 'Delayed'

export interface KpiPeriodValue {
  value: number
  previous: number
  spark: number[]
}

export interface KpiDefinition {
  id: string
  label: string
  unit: KpiUnit
  definition: string
  higherIsBetter: boolean
  periods: Record<Period, KpiPeriodValue>
}

export interface DeliveryPoint {
  label: string
  deliveries: number
}
export interface DemandPoint {
  hour: string
  demand: number
  activeDrivers: number
}
export interface VehicleMixPoint {
  name: string
  trips: number
  color: string
}
export interface AreaPerformance {
  area: string
  onTimeRate: number
  matchTimeSeconds: number
}

export interface PeriodSeries {
  deliveries: DeliveryPoint[]
  demandSupply: DemandPoint[]
  vehicleMix: VehicleMixPoint[]
  areas: AreaPerformance[]
}

export interface Shipment {
  id: string
  route: string
  vehicle: string
  status: ShipmentStatus
  etaMinutes: number
}

export const SAMPLE_DATA_NOTE =
  'Sample data for concept demonstration; figures are illustrative, not live service metrics.'
export const LAST_UPDATED = 'Today, 6:30 PM IST'

export const kpis: KpiDefinition[] = [
  {
    id: 'deliveries',
    label: 'Deliveries completed',
    unit: 'deliveries',
    higherIsBetter: true,
    definition: 'Completed handovers in the selected period; shows the network’s delivery volume.',
    periods: {
      today: { value: 4120, previous: 4030, spark: [52, 48, 62, 58, 68, 64, 82, 88] },
      week: { value: 28940, previous: 27850, spark: [48, 54, 51, 65, 60, 75, 88] },
      month: { value: 124860, previous: 119900, spark: [45, 50, 58, 55, 66, 72, 81, 92] },
    },
  },
  {
    id: 'on-time',
    label: 'On-time delivery rate',
    unit: 'percent',
    higherIsBetter: true,
    definition: 'Share handed over within the estimated window; a view of delivery reliability.',
    periods: {
      today: { value: 94.2, previous: 93.8, spark: [89, 92, 91, 94, 92, 95, 96, 94] },
      week: { value: 94.4, previous: 94.0, spark: [91, 92, 94, 93, 95, 94, 96] },
      month: { value: 94.6, previous: 94.1, spark: [90, 92, 91, 94, 93, 96, 95, 97] },
    },
  },
  {
    id: 'delivery-time',
    label: 'Average delivery time',
    unit: 'minutes',
    higherIsBetter: false,
    definition: 'Typical booking-to-handover time; helps set realistic expectations for routes.',
    periods: {
      today: { value: 39.5, previous: 40.1, spark: [45, 42, 44, 39, 41, 38, 40, 37] },
      week: { value: 38.7, previous: 39.8, spark: [44, 42, 40, 41, 38, 39, 37] },
      month: { value: 38, previous: 39.2, spark: [44, 42, 43, 40, 39, 38, 37, 36] },
    },
  },
  {
    id: 'utilisation',
    label: 'Fleet utilisation',
    unit: 'percent',
    higherIsBetter: true,
    definition: 'Share of online driver time spent on trips; indicates how fleet capacity is used.',
    periods: {
      today: { value: 79, previous: 77.8, spark: [64, 68, 74, 71, 78, 80, 76, 82] },
      week: { value: 80.2, previous: 79.1, spark: [70, 73, 78, 75, 81, 80, 84] },
      month: { value: 81, previous: 79.8, spark: [68, 72, 75, 74, 80, 83, 81, 86] },
    },
  },
  {
    id: 'match-time',
    label: 'Booking-to-match time',
    unit: 'seconds',
    higherIsBetter: false,
    definition: 'Time from request to a matched driver; shorter waits help bookings move forward.',
    periods: {
      today: { value: 52, previous: 54, spark: [62, 58, 59, 54, 57, 51, 53, 49] },
      week: { value: 50, previous: 52, spark: [61, 58, 53, 55, 49, 51, 47] },
      month: { value: 48, previous: 51, spark: [60, 57, 55, 52, 50, 48, 46, 45] },
    },
  },
  {
    id: 'pickup-eta',
    label: 'Average pickup ETA',
    unit: 'minutes',
    higherIsBetter: false,
    definition: 'Estimated time from booking to pickup; helps plan dispatch and customer updates.',
    periods: {
      today: { value: 12.2, previous: 12.8, spark: [15, 14, 14, 12, 13, 11, 12, 10] },
      week: { value: 11.6, previous: 12.1, spark: [14, 13, 12, 12, 11, 12, 10] },
      month: { value: 11, previous: 11.8, spark: [14, 13, 13, 12, 11, 10, 11, 9] },
    },
  },
  {
    id: 'acceptance',
    label: 'Driver acceptance rate',
    unit: 'percent',
    higherIsBetter: true,
    definition:
      'Share of offered trips accepted by drivers; reflects matching fit and availability.',
    periods: {
      today: { value: 85.6, previous: 84.9, spark: [80, 83, 81, 85, 84, 87, 86, 89] },
      week: { value: 86.2, previous: 85.4, spark: [82, 84, 85, 83, 87, 86, 89] },
      month: { value: 87, previous: 86.1, spark: [81, 83, 85, 84, 87, 88, 86, 90] },
    },
  },
  {
    id: 'cancellation',
    label: 'Cancellation rate',
    unit: 'percent',
    higherIsBetter: false,
    definition:
      'Share of bookings cancelled before completion; fewer cancellations mean less disruption.',
    periods: {
      today: { value: 7.1, previous: 7.4, spark: [10, 9, 8, 8, 7, 8, 6, 7] },
      week: { value: 6.8, previous: 7.1, spark: [9, 8, 7, 8, 7, 6, 7] },
      month: { value: 6.4, previous: 6.9, spark: [9, 8, 8, 7, 7, 6, 7, 5] },
    },
  },
  {
    id: 'completion',
    label: 'Trip completion rate',
    unit: 'percent',
    higherIsBetter: true,
    definition: 'Share of matched trips reaching handover; helps track end-to-end execution.',
    periods: {
      today: { value: 92.1, previous: 91.7, spark: [88, 89, 91, 90, 93, 92, 94, 93] },
      week: { value: 93.2, previous: 92.8, spark: [89, 91, 92, 91, 94, 93, 95] },
      month: { value: 93.8, previous: 93.1, spark: [89, 91, 92, 92, 94, 95, 93, 96] },
    },
  },
  {
    id: 'rating',
    label: 'Average rating',
    unit: 'rating',
    higherIsBetter: true,
    definition: 'Average post-delivery feedback score; a signal of the handover experience.',
    periods: {
      today: { value: 4.75, previous: 4.72, spark: [4.5, 4.6, 4.7, 4.6, 4.8, 4.7, 4.9, 4.8] },
      week: { value: 4.78, previous: 4.75, spark: [4.6, 4.7, 4.7, 4.8, 4.7, 4.9, 4.8] },
      month: { value: 4.8, previous: 4.76, spark: [4.6, 4.7, 4.7, 4.8, 4.8, 4.9, 4.8, 4.9] },
    },
  },
]

const demandPattern = [
  12, 9, 7, 6, 8, 16, 34, 58, 72, 68, 56, 48, 42, 39, 43, 55, 72, 88, 92, 81, 63, 45, 29, 18,
]
const driverPattern = [
  24, 21, 18, 16, 18, 27, 38, 51, 58, 60, 59, 56, 51, 48, 50, 57, 66, 73, 78, 76, 65, 52, 39, 30,
]

function makeSeries(period: Period, volume: number, labels: string[], daily: number[]) {
  const demandScale = period === 'today' ? 1 : period === 'week' ? 1.05 : 1.08
  const onTimeOffset = period === 'today' ? 0 : period === 'week' ? 0.2 : 0.4
  const matchTimeOffset = period === 'today' ? 0 : period === 'week' ? -2 : -4
  const bikeTrips = Math.round(volume * 0.51)
  const threeWheelerTrips = Math.round(volume * 0.27)
  const miniTruckTrips = Math.round(volume * 0.16)
  return {
    deliveries: labels.map((label, index) => ({
      label,
      deliveries: Math.round((volume * daily[index]) / daily.reduce((sum, item) => sum + item, 0)),
    })),
    demandSupply: demandPattern.map((demand, hour) => ({
      hour: `${String(hour).padStart(2, '0')}:00`,
      demand: Math.round(demand * demandScale),
      activeDrivers: Math.round(driverPattern[hour] * demandScale),
    })),
    vehicleMix: [
      { name: '2-Wheeler', trips: bikeTrips, color: 'var(--chart-1)' },
      { name: '3-Wheeler', trips: threeWheelerTrips, color: 'var(--chart-2)' },
      { name: 'Mini truck', trips: miniTruckTrips, color: 'var(--chart-3)' },
      {
        name: 'Truck',
        trips: volume - bikeTrips - threeWheelerTrips - miniTruckTrips,
        color: 'var(--chart-4)',
      },
    ],
    areas: [
      {
        area: 'Koramangala',
        onTimeRate: 95.1 + onTimeOffset,
        matchTimeSeconds: 45 + matchTimeOffset,
      },
      {
        area: 'Indiranagar',
        onTimeRate: 94.8 + onTimeOffset,
        matchTimeSeconds: 47 + matchTimeOffset,
      },
      {
        area: 'Jayanagar',
        onTimeRate: 95.4 + onTimeOffset,
        matchTimeSeconds: 43 + matchTimeOffset,
      },
      {
        area: 'HSR Layout',
        onTimeRate: 94.2 + onTimeOffset,
        matchTimeSeconds: 50 + matchTimeOffset,
      },
      {
        area: 'Whitefield',
        onTimeRate: 92.8 + onTimeOffset,
        matchTimeSeconds: 58 + matchTimeOffset,
      },
      {
        area: 'Electronic City',
        onTimeRate: 93.6 + onTimeOffset,
        matchTimeSeconds: 54 + matchTimeOffset,
      },
      {
        area: 'Yelahanka',
        onTimeRate: 92.4 + onTimeOffset,
        matchTimeSeconds: 61 + matchTimeOffset,
      },
    ],
  }
}

const dayLabels = ['06', '08', '10', '12', '14', '16', '18', '20', '22']
const dayPattern = [5, 8, 13, 12, 10, 11, 16, 17, 8]
const weekLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const weekPattern = [12, 13, 14, 13, 16, 18, 14]
const monthLabels = ['W1', 'W2', 'W3', 'W4']
const monthPattern = [23, 24, 26, 27]

export const series: Record<Period, PeriodSeries> = {
  today: makeSeries('today', 4120, dayLabels, dayPattern),
  week: makeSeries('week', 28940, weekLabels, weekPattern),
  month: makeSeries('month', 124860, monthLabels, monthPattern),
}

export const shipments: Shipment[] = [
  {
    id: 'RY-48213',
    route: 'Koramangala → Indiranagar',
    vehicle: '2-Wheeler',
    status: 'In transit',
    etaMinutes: 18,
  },
  {
    id: 'RY-48214',
    route: 'HSR Layout → Koramangala',
    vehicle: '3-Wheeler',
    status: 'Matched',
    etaMinutes: 12,
  },
  {
    id: 'RY-48215',
    route: 'Whitefield → Marathahalli',
    vehicle: 'Mini truck',
    status: 'Booked',
    etaMinutes: 35,
  },
  {
    id: 'RY-48216',
    route: 'Jayanagar → Basavanagudi',
    vehicle: '2-Wheeler',
    status: 'Delivered',
    etaMinutes: 0,
  },
  {
    id: 'RY-48217',
    route: 'Yelahanka → Hebbal',
    vehicle: 'Truck',
    status: 'Delayed',
    etaMinutes: 42,
  },
  {
    id: 'RY-48218',
    route: 'Indiranagar → Domlur',
    vehicle: '3-Wheeler',
    status: 'In transit',
    etaMinutes: 9,
  },
  {
    id: 'RY-48219',
    route: 'Electronic City → HSR Layout',
    vehicle: 'Mini truck',
    status: 'Matched',
    etaMinutes: 16,
  },
  {
    id: 'RY-48220',
    route: 'Koramangala → Jayanagar',
    vehicle: '2-Wheeler',
    status: 'Booked',
    etaMinutes: 24,
  },
  {
    id: 'RY-48221',
    route: 'Whitefield → KR Puram',
    vehicle: 'Truck',
    status: 'In transit',
    etaMinutes: 31,
  },
  {
    id: 'RY-48222',
    route: 'HSR Layout → BTM Layout',
    vehicle: '3-Wheeler',
    status: 'Delivered',
    etaMinutes: 0,
  },
  {
    id: 'RY-48223',
    route: 'Hebbal → Yelahanka',
    vehicle: '2-Wheeler',
    status: 'Delayed',
    etaMinutes: 28,
  },
  {
    id: 'RY-48224',
    route: 'Jayanagar → Koramangala',
    vehicle: 'Mini truck',
    status: 'Matched',
    etaMinutes: 14,
  },
]
