// /components/product-image.tsx
// Product photo, or a branded "photo coming soon" panel when the product has
// no photo yet. We never show a photo of a different product in its place.
import Image from 'next/image'
import type { Product } from '@/lib/products'

export function ProductImage({
  product,
  sizes,
  priority = false,
}: {
  product: Product
  sizes: string
  priority?: boolean
}) {
  if (product.image) {
    return (
      <Image
        src={product.image}
        alt={product.imageAlt}
        fill
        loading="eager"
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
    )
  }
  return (
    <div
      role="img"
      aria-label={`${product.name}: photo coming soon`}
      className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-sage-light to-cream p-6 text-center"
    >
      <Image
        src="/brand/veginn-fresh-logo-header.png"
        alt=""
        width={568}
        height={226}
        className="h-auto w-2/3 max-w-[220px] opacity-90"
      />
      <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-forest">
        Photo coming soon
      </span>
    </div>
  )
}
