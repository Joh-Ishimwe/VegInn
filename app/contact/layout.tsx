import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact VegInn',
  description:
    'Contact VegInn in Kigali: call +250 786 866 111, email info@veginn.rw or message us on WhatsApp to order VegInn Fresh or discuss a business partnership.',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact VegInn',
    description: 'Phone, email and WhatsApp for orders, enquiries and partnerships.',
    url: '/contact',
    images: ['/brand/og-veginn.jpg'],
  },
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
