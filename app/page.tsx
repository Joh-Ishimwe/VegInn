// /app/page.tsx
//
// Landing page. Layout: hero, "Shop Our Fresh Mixes", custom orders,
// then a three-step "how to order" strip.
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Carrot, CookingPot, MessageCircle } from 'lucide-react'
import { getProduct, orderMessage, type Product } from '@/lib/products'
import { whatsappLink, customOrderWhatsappMessage } from '@/lib/site'
import { SectionHeading } from '@/components/section-heading'
import { WhatsAppIcon } from '@/components/whatsapp-float'

// Shown on the landing page, in this order.
const featuredSlugs = ['mixed-vegetables', 'broccoli-veg-mix', 'bell-pepper-mix']

const orderSteps = [
  { icon: Carrot, label: 'Choose your vegetables' },
  { icon: MessageCircle, label: 'Place your order' },
  { icon: CookingPot, label: 'Enjoy fresh ingredients' },
]

export default function HomePage() {
  const featured = featuredSlugs
    .map((slug) => getProduct(slug))
    .filter((p): p is Product => p !== undefined && p.image !== null)

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-cream">
        <div className="container-page grid items-center gap-10 py-12 md:py-16 lg:grid-cols-2 lg:py-20">
          <div>
            <h1 className="text-5xl font-bold leading-[1.05] md:text-6xl lg:text-7xl">From Farm to Kitchen.</h1>
            <p className="tagline mt-5 text-2xl leading-snug text-sage-dark md:text-3xl">
              Fresh vegetables. Less preparation. More convenience.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/products" className="btn-primary px-7 text-base">
                Explore Products <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <a href="#custom-orders" className="btn-outline px-7 text-base">
                Custom Orders
              </a>
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-xl">
            <Image
              src="/products/broccoli-veg-mix.jpg"
              alt="VegInn Fresh Broccoli Veg Mix: washed and chopped broccoli, carrots and green beans in a ready-to-cook pack"
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Shop our fresh mixes */}
      <section className="section bg-white" aria-labelledby="shop-mixes">
        <div className="container-page">
          <SectionHeading
            id="shop-mixes"
            title="Shop Our Fresh Mixes"
            intro="Washed, chopped and ready to cook, in 250 g and 500 g packs."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => (
              <article key={p.slug} className="card flex flex-col overflow-hidden text-center">
                <Link
                  href={`/products/${p.slug}`}
                  className="relative block aspect-[4/3] overflow-hidden bg-cream"
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <Image
                    src={p.image as string}
                    alt={p.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </Link>
                <div className="flex flex-1 flex-col items-center p-6">
                  <h3 className="text-xl font-semibold">
                    <Link href={`/products/${p.slug}`} className="hover:underline">
                      {p.name}
                    </Link>
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">{p.ingredients.join(', ')}</p>
                  <a
                    href={whatsappLink(orderMessage(p))}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Order ${p.name} on WhatsApp`}
                    className="btn-primary mt-5 px-8"
                  >
                    Order now <ArrowRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-8 text-center">
            <Link href="/products" className="inline-flex items-center gap-2 font-semibold text-forest hover:underline">
              See all products <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </p>
        </div>
      </section>

      {/* Custom orders */}
      <section id="custom-orders" className="section scroll-mt-24 bg-cream" aria-labelledby="custom-orders-title">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2">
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
            <SectionHeading
              align="left"
              id="custom-orders-title"
              title="Your Vegetables. Your Quantity."
              intro="Custom orders for homes and businesses: a single vegetable or a mix, in the quantity you need."
            />
            <a
              href={whatsappLink(customOrderWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp -mt-4"
            >
              <WhatsAppIcon size={18} /> Request a Custom Order
            </a>
          </div>
        </div>
      </section>

      {/* How to order */}
      <section className="border-y border-border/60 bg-white" aria-label="How to order">
        <ol className="container-page grid gap-6 py-8 sm:grid-cols-3">
          {orderSteps.map(({ icon: Icon, label }, i) => (
            <li key={label} className="flex items-center justify-center gap-4">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-sage-light text-forest">
                <Icon size={26} aria-hidden="true" />
              </span>
              <span className="text-lg font-semibold text-charcoal">
                <span className="sr-only">Step {i + 1}: </span>
                {label}
              </span>
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}
