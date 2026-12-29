import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About VegInn: Our Story, Mission and Values',
  description:
    'VegInn is a Rwandan agricultural enterprise connecting smallholder farmers to modern markets, also offering VegInn Fresh ready-to-cook vegetables.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About VegInn',
    description: 'Our story, mission and values, and how VegInn connects smallholder farmers to modern markets.',
    url: '/about',
    images: ['/farmer-2.jpg'],
  },
}

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
