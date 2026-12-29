// /app/custom-orders/page.tsx
import type { Metadata } from 'next'
import Image from 'next/image'
import { CustomOrderForm } from '@/components/forms/custom-order-form'
import { Swoosh } from '@/components/swoosh'

const description =
  'Choose the vegetables you need, how you want them prepared and the quantity that works for you. From everyday household cooking to larger commercial kitchens, VegInn makes vegetable preparation more convenient.'

export const metadata: Metadata = {
  title: 'Custom Orders',
  description,
  alternates: { canonical: '/custom-orders' },
  openGraph: { title: 'Custom Orders | VegInn', description, url: '/custom-orders' },
}

const examples = ['Carrots', 'Green peas', 'Green beans', 'Broccoli', 'Bell peppers']
const steps = [
  'Choose your vegetables, quantities and cutting styles.',
  'Send your request to us on WhatsApp.',
  'We confirm availability, pricing and delivery, then prepare your order.',
]

export default function CustomOrdersPage() {
  return (
    <>
      <section className="border-b border-border/60 bg-cream">
        <div className="container-page py-10 md:py-12">
          <p className="eyebrow mb-3">Custom Orders</p>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-5xl">Your Vegetables. Your Quantity. Your Way.</h1>
          <Swoosh className="mt-4 w-28" />
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">{description}</p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-page grid items-start gap-10 lg:grid-cols-2">
          <div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
              <Image
                src="/vegetables-1.png"
                alt="Trays of individually packaged, chopped vegetables"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <h2 className="mt-8 text-2xl font-bold">How it works</h2>
            <ol className="mt-4 grid gap-3">
              {steps.map((s, i) => (
                <li key={s} className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-forest text-sm font-bold text-gold">
                    {i + 1}
                  </span>
                  <span className="pt-0.5 text-muted-foreground">{s}</span>
                </li>
              ))}
            </ol>
            <h2 className="mt-8 text-2xl font-bold">Vegetables you can choose</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {examples.map((v) => (
                <li key={v} className="rounded-full border border-forest/30 bg-cream px-4 py-1 text-sm font-medium text-forest">
                  {v}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-muted-foreground">Need something else? Choose &ldquo;Other&rdquo; in the form.</p>
          </div>

          <div className="card p-6 md:p-8">
            <h2 className="mb-6 text-2xl font-bold">Build Your Custom Order</h2>
            <CustomOrderForm />
          </div>
        </div>
      </section>
    </>
  )
}
