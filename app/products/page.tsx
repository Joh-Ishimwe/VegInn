// /app/products/page.tsx
import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { MessageCircle, Snowflake, Truck } from 'lucide-react'
import { products, categoryLabels, type ProductCategory } from '@/lib/products'
import { whatsappLink, generalWhatsappMessage, customOrderWhatsappMessage } from '@/lib/site'
import { ProductCard } from '@/components/product-card'
import { PageHero } from '@/components/page-hero'
import { CtaBand } from '@/components/cta-band'

export const metadata: Metadata = {
  title: 'Our Products: VegInn Fresh Ready-to-Cook Vegetables',
  description:
    'VegInn Fresh ready-to-cook vegetables: Bell Pepper Mix, Broccoli Veg Mix, Mixed Vegetables in 250 g and 500 g packs, with custom large packs for bigger orders. Order on WhatsApp.',
  alternates: { canonical: '/products' },
  openGraph: {
    title: 'VegInn Fresh: Ready-to-Cook Vegetables',
    description: 'Freshly chopped vegetable mixes in 250 g and 500 g packs, or custom packs for larger orders.',
    url: '/products',
    images: ['/brand/og-veginn.jpg'],
  },
}

const order: ProductCategory[] = ['mix']

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="VegInn Fresh"
        title="Our Products"
        intro="Fresh. Convenient. Ready to cook. Washed and chopped vegetables from the farmers we work with, packed in 250 g and 500 g sizes, or in larger custom packs made to order."
      >
        <a
          href={whatsappLink(generalWhatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-whatsapp"
        >
          <MessageCircle size={18} aria-hidden="true" /> Ask us on WhatsApp
        </a>
      </PageHero>

      {/* How ordering works */}
      <section aria-label="How ordering works" className="border-b border-border/60 bg-white">
        <ol className="container-page grid gap-4 py-6 text-sm sm:grid-cols-3">
          {[
            { icon: MessageCircle, text: 'Choose a product and tap Order to message us on WhatsApp.' },
            { icon: Truck, text: 'We confirm price, availability and delivery with you directly.' },
            { icon: Snowflake, text: 'Keep your vegetables refrigerated and cook straight from the pack.' },
          ].map(({ icon: Icon, text }, i) => (
            <li key={text} className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sage-light text-forest">
                <Icon size={18} aria-hidden="true" />
              </span>
              <span className="pt-1.5 text-muted-foreground">
                <span className="font-semibold text-charcoal">{i + 1}. </span>
                {text}
              </span>
            </li>
          ))}
        </ol>
      </section>

      {order.map((cat) => {
        const items = products.filter((p) => p.category === cat)
        if (!items.length) return null
        return (
          <section key={cat} className="section pb-4 md:pb-8" aria-labelledby={`cat-${cat}`}>
            <div className="container-page">
              <h2 id={`cat-${cat}`} className="mb-8 text-2xl font-bold md:text-3xl">
                {categoryLabels[cat]}
              </h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((p) => (
                  <ProductCard key={p.slug} product={p} />
                ))}
              </div>
            </div>
          </section>
        )
      })}

      {/* Custom large packs */}
      <section className="section" aria-labelledby="custom-orders">
        <div className="container-page grid items-center gap-8 lg:grid-cols-2">
          <div className="relative aspect-[2/1] overflow-hidden rounded-[2rem] bg-white shadow-xl">
            <Image
              src="/products/bulk-packs.jpg"
              alt="Large VegInn Fresh bags of chopped carrots, green beans, green peas, broccoli and red peppers"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 id="custom-orders" className="text-2xl font-bold md:text-3xl">
              Custom large packs for bigger orders
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Cooking for a restaurant, hotel, school or event? We prepare larger packs of a single vegetable or a
              mix, washed, chopped and packed to your order. Tell us what you need and we will confirm the details
              with you.
            </p>
            <a
              href={whatsappLink(customOrderWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp mt-6 inline-flex"
            >
              <MessageCircle size={18} aria-hidden="true" /> Order large packs on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="container-page pt-8" aria-label="Product information note">
        <p className="rounded-2xl border border-border bg-white p-5 text-sm text-muted-foreground">
          Prices and availability are confirmed when you order. Products marked
          &ldquo;Details being finalised&rdquo; will show full ingredient lists soon. For business and bulk orders, see{' '}
          <Link href="/partners" className="font-medium text-forest underline">
            Business Partnerships
          </Link>
          .
        </p>
      </section>

      <CtaBand />
    </>
  )
}
