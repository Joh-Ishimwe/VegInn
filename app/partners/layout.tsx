import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Business Partnerships: Fresh Vegetable Supply in Rwanda',
  description:
    'VegInn supplies supermarkets, restaurants, hotels and institutions in Rwanda with sorted, graded fresh produce and bulk prepared vegetables. Send a partnership enquiry.',
  alternates: { canonical: '/partners' },
  openGraph: {
    title: 'Partner With VegInn',
    description: 'Fresh produce sourcing, aggregation, handling, bulk preparation and distribution for businesses.',
    url: '/partners',
    images: ['/vegetables-3.jpg'],
  },
}

export default function PartnersLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
