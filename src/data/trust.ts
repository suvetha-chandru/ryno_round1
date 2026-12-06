export const trustFeatures = [
  {
    id: 'verified',
    title: 'Verified drivers',
    description: 'Driver and vehicle checks are part of the concept onboarding flow.',
  },
  {
    id: 'tracking',
    title: 'Live tracking',
    description: 'A sample route view helps you follow a delivery as it moves.',
  },
  {
    id: 'fares',
    title: 'Upfront fares',
    description: 'A fare estimate is shown before booking, with charges clearly itemised.',
  },
] as const

export const sampleFare = [
  { label: 'Base fare', amount: 75 },
  { label: 'Distance', amount: 142 },
  { label: 'Handling', amount: 51 },
] as const
