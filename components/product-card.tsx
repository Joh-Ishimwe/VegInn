// /components/product-card.tsx
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { type Product, formatPrice, orderMessage } from '@/lib/products'
import { whatsappLink } from '@/lib/site'
import { ProductImage } from '@/components/product-image'
import { WhatsAppIcon } from '@/components/whatsapp-float'

export function ProductCard({ product, headingLevel = 'h3' }: { product: Product; headingLevel?: 'h2' | 'h3' }) {
  const Heading = headingLevel
  const prices = product.sizes.map((s) => formatPrice(product, s)).filter(Boolean)
  const href = `/products/${product.slug}`

  return (
    <article className="card group flex flex-col overflow-hidden">
      <Link href={href} className="relative block aspect-[4/3] overflow-hidden bg-cream" tabIndex={-1} aria-hidden="true">
        <ProductImage product={product} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
        {product.label && (
          <span className="absolute left-3 top-3 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-charcoal">
            {product.label}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <Heading className="text-xl font-semibold">
          <Link href={href} className="hover:underline">
            {product.name}
          </Link>
        </Heading>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{product.shortDescription}</p>

        <dl className="mt-4 grid gap-2 text-sm">
          <div className="flex flex-wrap items-center gap-2">
            <dt className="sr-only">Sizes</dt>
            {product.sizes.map((s) => (
              <dd key={s} className="rounded-full border border-forest/30 px-3 py-0.5 font-medium text-forest">
                {s}
              </dd>
            ))}
          </div>
          <div>
            <dt className="inline font-medium text-charcoal">Ingredients: </dt>
            <dd className="inline text-muted-foreground">
              {product.ingredients.length ? product.ingredients.join(', ') : 'Details being finalised'}
            </dd>
          </div>
          <div>
            <dt className="inline font-medium text-charcoal">Storage: </dt>
            <dd className="inline text-muted-foreground">{product.storage}</dd>
          </div>
          <div>
            <dt className="inline font-medium text-charcoal">Price: </dt>
            <dd className="inline text-muted-foreground">{prices.length ? prices.join(' / ') : 'Price on request'}</dd>
          </div>
        </dl>

        <div className="mt-auto flex flex-wrap gap-2 pt-5">
          <a
            href={whatsappLink(orderMessage(product))}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp flex-1 px-4"
            aria-label={`Order ${product.name} on WhatsApp`}
          >
            <WhatsAppIcon size={18} />
            Order
          </a>
          <Link href={href} className="btn-outline flex-1 px-4" aria-label={`View details for ${product.name}`}>
            Details <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  )
}
