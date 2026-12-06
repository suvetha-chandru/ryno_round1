export type VehicleType = 'bike' | 'three' | 'mini' | 'truck'

export interface FleetVehicle {
  id: VehicleType
  name: string
  capacity: string
  typicalUse: string
  idealFor: string
  capacityScale: number
}

export const fleetVehicles: FleetVehicle[] = [
  {
    id: 'bike',
    name: '2-Wheeler',
    capacity: 'Up to 20 kg',
    typicalUse: 'Documents and small parcels',
    idealFor: 'Quick inner-city stops',
    capacityScale: 18,
  },
  {
    id: 'three',
    name: '3-Wheeler',
    capacity: 'Up to 500 kg',
    typicalUse: 'Shop restocks and carton loads',
    idealFor: 'Compact market routes',
    capacityScale: 38,
  },
  {
    id: 'mini',
    name: 'Mini truck',
    capacity: 'Up to 8 ft',
    typicalUse: 'Furniture and large cartons',
    idealFor: 'Moves across several wards',
    capacityScale: 68,
  },
  {
    id: 'truck',
    name: 'Truck',
    capacity: 'Heavy loads',
    typicalUse: 'Pallets and bulk goods',
    idealFor: 'Larger scheduled deliveries',
    capacityScale: 100,
  },
]
