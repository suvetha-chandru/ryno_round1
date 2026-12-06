export interface DeliveryStep {
  id: string
  title: string
  description: string
  status: string
  eta: string
}

export const deliverySteps: DeliveryStep[] = [
  {
    id: 'book',
    title: 'Book',
    description: 'Choose a vehicle and add pickup details.',
    status: 'Ready to book',
    eta: 'Now',
  },
  {
    id: 'match',
    title: 'Match',
    description: 'Nearby capacity is checked and matched.',
    status: 'Matching nearby',
    eta: 'Typically 40 sec',
  },
  {
    id: 'pickup',
    title: 'Pickup',
    description: 'The driver reaches the pickup point.',
    status: 'Driver arriving',
    eta: 'Typically 9 min',
  },
  {
    id: 'track',
    title: 'Track',
    description: 'Follow the route as the goods move.',
    status: 'In transit',
    eta: '18 min left',
  },
  {
    id: 'handover',
    title: 'Handover',
    description: 'Details are confirmed at the destination.',
    status: 'Near drop-off',
    eta: '3 min left',
  },
  {
    id: 'delivered',
    title: 'Delivered',
    description: 'The handover is completed and recorded.',
    status: 'Delivered',
    eta: 'Complete',
  },
]
