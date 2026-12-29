// /components/product-card.tsx
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { type Product, formatPrice, orderMessage } from '@/lib/products'
import { whatsappLink } from '@/lib/site'
import { ProductImage } from '@/components/product-image'
import { WhatsAppIcon } from '@/components/whatsapp-float'

export function ProductCard({ product, headingLevel = 'h3' }: { product: Product; headingLevel?: 'h2' | 'h3' }) {
  const Heading = headingLevel
  const price = formatPrice(product, product.netWeight)
  const href = `/products/${product.slug}`

  return (
    <article className="card flex flex-col overflow-hidden">
      <Link href={href} className="relative block aspect-[4/3] overflow-hidden bg-cream" tabIndex={-1} aria-hidden="true">
        <ProductImage product={product} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-baseline justify-between gap-3">
          <Heading className="text-xl font-semibold">
            <Link href={href} className="hover:underline">
              {product.name}
            </Link>
          </Heading>
          <span className="shrink-0 rounded-full bg-cream px-3 py-0.5 text-sm font-semibold text-forest">
            {product.netWeight}
          </span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{product.shortDescription}</p>
        <p className="mt-3 text-sm text-muted-foreground">
          <span className="font-medium text-charcoal">Ingredients: </span>
          {product.ingredients.join(', ')}
        </p>
        <p className="mt-2 text-sm font-medium text-charcoal">{price ?? 'Price on request'}</p>

        <div className="mt-auto flex flex-wrap gap-2 pt-5">
          <a
            href={whatsappLink(orderMessage(product, product.netWeight))}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp flex-1 px-4"
            aria-label={`Order ${product.name} on WhatsApp`}
          >
            <WhatsAppIcon size={18} />
            Order Now
          </a>
          <Link href={href} className="btn-outline flex-1 px-4" aria-label={`View details for ${product.name}`}>
            View Details <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  )
}
