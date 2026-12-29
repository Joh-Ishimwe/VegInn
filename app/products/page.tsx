// /app/products/page.tsx
import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { products } from '@/lib/products'
import { ProductCard } from '@/components/product-card'
import { PageHero } from '@/components/page-hero'
import { SectionHeading } from '@/components/section-heading'
import { Swoosh } from '@/components/swoosh'

export const metadata: Metadata = {
  title: 'Our Products: VegInn Fresh Ready-to-Cook Vegetables',
  description:
    'Washed, chopped and ready-to-cook vegetable mixes: Mixed Vegetables, Garden Stir-Fry Mix and Rainbow Pepper Mix, or a customized package. Order on WhatsApp.',
  alternates: { canonical: '/products' },
  openGraph: {
    title: 'VegInn Fresh: Ready-to-Cook Vegetables',
    description: 'Fresh vegetables, prepared for your kitchen. Choose a ready-to-cook mix or customize your order.',
    url: '/products',
    images: ['/brand/og-veginn.jpg'],
  },
}

export default function ProductsPage() {
  const mixes = products.filter((p) => p.category === 'mix')

  return (
    <>
      <PageHero
        eyebrow="Our Products"
        title="Fresh vegetables, prepared for your kitchen."
        intro="Enjoy the convenience of washed, chopped and ready-to-cook vegetables. Choose from our carefully prepared vegetable mixes or request a customized package to suit your needs."
        image="/products/mixed-vegetables.jpg"
        imageAlt="VegInn Fresh Mixed Vegetables pack beside fresh carrots and green beans"
      >
        <Link href="#mixes" className="btn-primary px-6">
          Explore Our Mixes <ArrowRight size={18} aria-hidden="true" />
        </Link>
        <Link href="/custom-orders" className="btn-outline px-6">
          Customize Your Order
        </Link>
      </PageHero>

      <section id="mixes" className="section bg-white" aria-labelledby="mixes-title">
        <div className="container-page">
          <SectionHeading id="mixes-title" title="Our Ready-to-Cook Mixes" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {mixes.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Prices and availability are confirmed when you order.
          </p>
        </div>
      </section>

      <section className="section bg-cream" aria-labelledby="custom-orders">
        <div className="container-page grid items-center gap-8 lg:grid-cols-2">
          <div className="relative aspect-[3/2] overflow-hidden rounded-xl">
            <Image
              src="/products/bulk-packs.jpg"
              alt="Large VegInn Fresh bags of chopped carrots, green beans, green peas, broccoli and red peppers"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 id="custom-orders" className="text-3xl font-bold md:text-4xl">
              More than a standard pack.
            </h2>
            <Swoosh className="mt-3 w-28" />
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Need larger quantities or a specific vegetable? Choose your vegetables, preferred cutting style and
              quantity, and we will prepare your order based on availability and your requirements.
            </p>
            <Link href="/custom-orders" className="btn-primary mt-6 px-6">
              Customize Your Order <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
