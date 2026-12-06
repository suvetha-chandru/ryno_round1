export interface FaqEntry {
  id: string
  question: string
  answer: string
}

export const faqEntries: FaqEntry[] = [
  {
    id: 'items',
    question: 'What can I send?',
    answer:
      'The concept covers everyday goods such as documents, parcels, cartons and shop stock. Vehicle choice depends on the item size, weight and route.',
  },
  {
    id: 'recurring',
    question: 'Can I set up recurring business deliveries?',
    answer:
      'The business enquiry is a place to share a recurring-route need. Availability and arrangements would need to be confirmed separately.',
  },
  {
    id: 'availability',
    question: 'How do I check availability in my area?',
    answer:
      'Enter the pickup area when enquiring or booking. Coverage and vehicle availability can vary by location and time.',
  },
  {
    id: 'partners',
    question: 'How do I join as a driver or fleet partner?',
    answer:
      'Use the expression-of-interest form to share a few contact details. This concept form sends nothing and is not an application.',
  },
  {
    id: 'fare',
    question: 'How is the fare decided?',
    answer:
      'A typical estimate can reflect the vehicle, route distance and handling needs. The sample fare here is illustrative only.',
  },
]
