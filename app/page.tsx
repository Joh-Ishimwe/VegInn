// /app/page.tsx
//
// Landing page: hero, "Shop Our Fresh Mixes", custom orders, how it works,
// then a short About VegInn / partnerships section. Detailed company
// information lives on the About, Farmers & Impact and Partnerships pages.
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { getProduct, formatPrice, orderMessage, type Product } from '@/lib/products'
import { whatsappLink } from '@/lib/site'
import { SectionHeading } from '@/components/section-heading'
import { HowItWorks } from '@/components/how-it-works'
import { Swoosh } from '@/components/swoosh'

// Shown on the landing page, in this order.
const featuredSlugs = ['mixed-vegetables', 'garden-stir-fry-mix', 'rainbow-pepper-mix']

const aboutCards = [
  {
    title: 'Our farmers',
    text: 'We work directly with smallholder farmers. Volumes and prices are agreed before harvest, so farmers plant with a market already in place.',
    image: '/farmer-1.jpg',
    alt: 'Smiling farmer holding freshly harvested red peppers',
    href: '/farmers',
    cta: 'Meet our farmers',
  },
  {
    title: 'Business partnerships',
    text: 'We supply supermarkets, restaurants, hotels and institutions with sorted, graded produce and prepared vegetables.',
    image: '/distributor-1.jpg',
    alt: 'Supermarket shelves stocked with fresh vegetables',
    href: '/partners',
    cta: 'Partner with VegInn',
  },
]

export default function HomePage() {
  const featured = featuredSlugs
    .map((slug) => getProduct(slug))
    .filter((p): p is Product => p !== undefined && p.image !== null)

  return (
    <>
      {/* Hero: cream content on the left, a full-height photograph on the right */}
      <section className="bg-cream" aria-labelledby="hero-title">
        <div className="grid lg:min-h-[34rem] lg:grid-cols-[9fr_11fr]">
          <div className="flex flex-col justify-center px-4 py-12 sm:px-6 lg:py-16 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-4">
            <h1 id="hero-title" className="text-5xl font-bold leading-[1.05] md:text-6xl lg:text-7xl">
              From Farm
              <br className="hidden sm:block" /> to Kitchen.
            </h1>
            <Swoosh className="mt-4 w-48" />
            <p className="tagline mt-5 max-w-md text-2xl leading-snug text-charcoal md:text-3xl">
              Fresh vegetables. Less preparation. More convenience.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link href="/products" className="btn-primary px-7 text-base">
                Explore Products <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link
                href="/custom-orders"
                className="font-semibold text-forest underline decoration-gold decoration-2 underline-offset-4 hover:text-forest-dark"
              >
                Custom Orders
              </Link>
            </div>
          </div>

          <div className="relative min-h-[18rem] overflow-hidden [clip-path:ellipse(150%_100%_at_50%_100%)] sm:min-h-[24rem] lg:-ml-[3vw] lg:min-h-0 lg:[clip-path:ellipse(100%_100%_at_100%_50%)]">
            <Image
              src="/products/broccoli-veg-mix.jpg"
              alt="VegInn Fresh Garden Stir-Fry Mix: washed and chopped broccoli, carrots and green beans in a ready-to-cook pack"
              fill
              priority
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Shop our fresh mixes */}
      <section className="section bg-white" aria-labelledby="shop-mixes">
        <div className="container-page">
          <SectionHeading id="shop-mixes" title="Shop Our Fresh Mixes" />
          <div className="grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => {
              const price = formatPrice(p, p.netWeight)
              return (
                <article
                  key={p.slug}
                  className="flex h-full flex-col rounded-xl border border-border bg-cream/50 p-4 text-center"
                >
                  <Link
                    href={`/products/${p.slug}`}
                    className="relative block aspect-[3/2] overflow-hidden rounded-lg bg-white"
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    <Image
                      src={p.image as string}
                      alt={p.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                      className="object-cover"
                    />
                  </Link>
                  <h3 className="mt-5 text-xl font-bold">
                    <Link href={`/products/${p.slug}`} className="hover:underline">
                      {p.name}
                    </Link>
                  </h3>
                  <p className="mt-1 text-sm text-charcoal">{p.ingredients.join(', ')}</p>
                  <p className="mt-3 text-sm text-muted-foreground">
                    <span className="font-semibold text-charcoal">Net weight:</span> {p.netWeight}
                    <span aria-hidden="true"> · </span>
                    <span className="font-semibold text-charcoal">{price ?? 'Price on request'}</span>
                  </p>
                  <a
                    href={whatsappLink(orderMessage(p, p.netWeight))}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Order ${p.name} on WhatsApp`}
                    className="btn-primary mx-auto mt-auto px-8"
                  >
                    Order now <ArrowRight size={16} aria-hidden="true" />
                  </a>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Customised vegetable orders */}
      <section id="custom-orders" className="scroll-mt-24 bg-cream" aria-labelledby="custom-orders-title">
        <div className="grid lg:grid-cols-[1.5fr_1fr]">
          <div className="relative aspect-[2/1] lg:aspect-auto lg:min-h-[26rem]">
            <Image
              src="/products/bulk-packs.jpg"
              alt="Large VegInn bags of chopped carrots, green beans, green peas, broccoli and red peppers, each with a round VegInn sticker"
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center px-4 py-12 sm:px-6 lg:px-12">
            <h2 id="custom-orders-title" className="text-3xl font-bold leading-tight md:text-4xl lg:text-5xl">
              Your Vegetables.
              <br /> Your Quantity.
            </h2>
            <Swoosh className="mt-4 w-40" />
            <p className="mt-5 max-w-md text-lg leading-relaxed text-charcoal">
              Choose your preferred vegetables, quantity and cutting style. Customized orders for households,
              restaurants, hotels and catering businesses.
            </p>
            <Link href="/custom-orders" className="btn-primary mt-7 self-start px-7 text-base">
              Request a Custom Order <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <HowItWorks />

      {/* About VegInn and partnerships (short; details live on their own pages) */}
      <section className="section bg-cream" aria-labelledby="about-veginn">
        <div className="container-page">
          <SectionHeading
            id="about-veginn"
            eyebrow="About VegInn"
            title="Strengthening Rwanda's vegetable value chain"
            intro="VegInn is a Rwandan agricultural enterprise. We connect smallholder farmers to modern markets and bring fresh, ready-to-cook vegetables to homes and businesses."
          />
          <div className="grid gap-6 md:grid-cols-2">
            {aboutCards.map((c) => (
              <article key={c.title} className="overflow-hidden rounded-xl border border-border bg-white">
                <div className="relative aspect-[16/9]">
                  <Image
                    src={c.image}
                    alt={c.alt}
                    fill
                    sizes="(min-width: 768px) 45vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.text}</p>
                  <Link
                    href={c.href}
                    className="mt-4 inline-flex items-center gap-2 font-semibold text-forest hover:underline"
                  >
                    {c.cta} <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-8 text-center">
            <Link href="/about" className="inline-flex items-center gap-2 font-semibold text-forest hover:underline">
              Read our story <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </p>
        </div>
      </section>
    </>
  )
}
