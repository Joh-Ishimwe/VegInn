// /app/custom-orders/page.tsx
import type { Metadata } from 'next'
import Image from 'next/image'
import { SectionHeading } from '@/components/section-heading'
import { CustomOrderForm } from '@/components/forms/custom-order-form'

const description =
  'Choose your preferred vegetables, quantity and cutting style. Customized orders for households, restaurants, hotels and catering businesses.'

export const metadata: Metadata = {
  title: 'Custom Orders',
  description,
  alternates: { canonical: '/custom-orders' },
  openGraph: { title: 'Custom Orders | VegInn', description, url: '/custom-orders' },
}

export default function CustomOrdersPage() {
  return (
    <section className="section bg-cream">
      <div className="container-page">
        <SectionHeading as="h1" eyebrow="Custom Orders" title="Your Vegetables. Your Quantity." intro={description} />
        <div className="grid items-start gap-8 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
            <Image
              src="/products/bulk-packs.jpg"
              alt="Bulk bags of VegInn vegetables"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="card p-6">
            <CustomOrderForm />
            <p className="mt-4 text-sm text-muted-foreground">
              Your request opens in WhatsApp. We will confirm availability, price and delivery details with you.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
