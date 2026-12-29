// /app/products/[slug]/page.tsx
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ChevronRight, Snowflake, ChefHat, Leaf, Info } from 'lucide-react'
import { products, getProduct, getRelatedProducts } from '@/lib/products'
import { site } from '@/lib/site'
import { ProductImage } from '@/components/product-image'
import { ProductCard } from '@/components/product-card'
import { OrderPanel } from '@/components/order-panel'

export const dynamicParams = false

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) return {}
  const title = `${product.name}: Ready-to-Cook Vegetables`
  return {
    title,
    description: `VegInn Fresh ${product.name}: ${product.shortDescription} ${product.sizes.join(' and ')} packs. Order on WhatsApp.`,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: `VegInn Fresh ${product.name}`,
      description: product.shortDescription,
      url: `/products/${product.slug}`,
      images: [product.image ?? '/brand/og-veginn.jpg'],
    },
  }
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) notFound()

  const related = getRelatedProducts(product.slug)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `VegInn Fresh ${product.name}`,
    description: product.description,
    brand: { '@type': 'Brand', name: site.productLine },
    ...(product.image ? { image: `${site.url}${product.image}` } : {}),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav aria-label="Breadcrumb" className="container-page pt-6 text-sm">
        <ol className="flex flex-wrap items-center gap-1 text-muted-foreground">
          <li><Link href="/" className="hover:text-forest hover:underline">Home</Link></li>
          <li aria-hidden="true"><ChevronRight size={14} /></li>
          <li><Link href="/products" className="hover:text-forest hover:underline">Products</Link></li>
          <li aria-hidden="true"><ChevronRight size={14} /></li>
          <li aria-current="page" className="font-medium text-charcoal">{product.name}</li>
        </ol>
      </nav>

      <section className="container-page grid gap-10 py-8 md:py-12 lg:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-white shadow-xl">
          <ProductImage product={product} sizes="(min-width: 1024px) 50vw, 100vw" priority />
        </div>

        <div>
          <p className="eyebrow mb-3">
            <Leaf size={14} className="text-sage" aria-hidden="true" /> VegInn Fresh
          </p>
          <h1 className="text-4xl font-bold md:text-5xl">{product.name}</h1>
          <p className="mt-2 text-lg font-medium text-sage-dark">Ready-to-cook vegetables</p>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{product.description}</p>

          {!product.confirmed && (
            <p className="mt-5 flex gap-2 rounded-xl bg-gold/15 p-4 text-sm text-charcoal">
              <Info size={18} className="mt-0.5 shrink-0 text-[#8a5a12]" aria-hidden="true" />
              Some details for this product are being finalised. Ask us on WhatsApp for the current ingredients
              and availability.
            </p>
          )}

          <div className="mt-6">
            <OrderPanel product={product} />
          </div>
        </div>
      </section>

      <section className="container-page grid gap-6 pb-12 md:grid-cols-3" aria-label="Product information">
        <div className="card p-6">
          <h2 className="flex items-center gap-2 text-lg font-semibold">
            <Leaf size={20} aria-hidden="true" /> Ingredients
          </h2>
          {product.ingredients.length ? (
            <ul className="mt-3 grid gap-1 text-muted-foreground">
              {product.ingredients.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-muted-foreground">Ingredient list being finalised.</p>
          )}
          <p className="mt-4 text-sm">
            <span className="font-semibold">Net weight: </span>
            <span className="text-muted-foreground">{product.sizes.join(' and ')}</span>
          </p>
        </div>

        <div className="card p-6">
          <h2 className="flex items-center gap-2 text-lg font-semibold">
            <ChefHat size={20} aria-hidden="true" /> How to prepare
          </h2>
          <ol className="mt-3 grid list-decimal gap-2 pl-5 text-muted-foreground">
            {product.preparation.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </div>

        <div className="card p-6">
          <h2 className="flex items-center gap-2 text-lg font-semibold">
            <Snowflake size={20} aria-hidden="true" /> Storage
          </h2>
          <p className="mt-3 text-muted-foreground">{product.storage}</p>
          <p className="mt-3 text-sm text-muted-foreground">
            Always check the best-before date and storage instructions printed on the pack.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="related-title">
        <div className="container-page">
          <h2 id="related-title" className="mb-8 text-2xl font-bold md:text-3xl">You may also like</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
