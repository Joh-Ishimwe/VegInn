// /app/layout.tsx
import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { Analytics } from '@vercel/analytics/next'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { WhatsAppFloat } from '@/components/whatsapp-float'
import { Toaster } from '@/components/ui/toaster'
import { site } from '@/lib/site'
import './globals.css'

// Brand fonts are self-hosted (app/fonts) so pages do not wait on Google Fonts.
const poppins = localFont({
  src: [
    { path: './fonts/poppins-latin-500-normal.woff2', weight: '500', style: 'normal' },
    { path: './fonts/poppins-latin-600-normal.woff2', weight: '600', style: 'normal' },
    { path: './fonts/poppins-latin-700-normal.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-poppins',
  display: 'swap',
})

const inter = localFont({
  src: './fonts/inter-latin-wght-normal.woff2',
  weight: '100 900',
  variable: '--font-inter',
  display: 'swap',
})

const lora = localFont({
  src: [
    { path: './fonts/lora-latin-400-italic.woff2', weight: '400', style: 'italic' },
    { path: './fonts/lora-latin-500-italic.woff2', weight: '500', style: 'italic' },
  ],
  variable: '--font-lora',
  display: 'swap',
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#24583D',
}

const defaultTitle = 'VegInn | From Farm to Kitchen in Rwanda'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: defaultTitle,
    template: '%s | VegInn',
  },
  description: site.description,
  keywords: [
    'VegInn',
    'VegInn Fresh',
    'ready-to-cook vegetables Rwanda',
    'chopped vegetables Kigali',
    'fresh produce supplier Rwanda',
    'vegetable value chain',
    'smallholder farmers Rwanda',
    'post-harvest handling',
    'vegetable supplier for restaurants Kigali',
  ],
  authors: [{ name: 'VegInn' }],
  creator: 'VegInn',
  publisher: 'VegInn',
  alternates: { canonical: '/' },
  formatDetection: { email: false, address: false, telephone: false },
  openGraph: {
    type: 'website',
    locale: 'en_RW',
    url: site.url,
    siteName: 'VegInn',
    title: defaultTitle,
    description: site.description,
    images: [
      {
        url: '/brand/og-veginn.jpg',
        width: 1200,
        height: 630,
        alt: 'VegInn Fresh ready-to-cook vegetable packs',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: defaultTitle,
    description: site.description,
    images: ['/brand/og-veginn.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/brand/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'VegInn',
    url: site.url,
    logo: `${site.url}/brand/icon-512.png`,
    slogan: site.tagline,
    description: site.description,
    email: site.email,
    telephone: site.phoneDisplay,
    address: { '@type': 'PostalAddress', addressLocality: 'Kigali', addressCountry: 'RW' },
    brand: { '@type': 'Brand', name: site.productLine },
    sameAs: Object.values(site.social),
  }

  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable} ${lora.variable}`}>
      <body className="flex min-h-screen flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:text-white"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppFloat />
        <Analytics />
        <Toaster />
      </body>
    </html>
  )
}
