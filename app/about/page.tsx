// /app/about/page.tsx
import Image from 'next/image'
import Link from 'next/link'
import { Sprout, Scissors, Package, Handshake } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { SectionHeading } from '@/components/section-heading'
import { Swoosh } from '@/components/swoosh'

const steps = [
  {
    icon: Sprout,
    title: 'Source',
    text: 'Develop relationships with local vegetable growers.',
    image: '/farmer-1.jpg',
    alt: 'A smiling farmer holding freshly picked red peppers',
  },
  {
    icon: Scissors,
    title: 'Prepare',
    text: 'Sort, grade, clean and prepare vegetables.',
    image: '/vegetables-3.jpg',
    alt: 'Crates of prepared vegetables on a kitchen table',
  },
  {
    icon: Package,
    title: 'Package',
    text: 'Provide convenient vegetable mixes and customized orders.',
    image: '/products/mixed-vegetables.jpg',
    alt: 'A VegInn Fresh Mixed Vegetables pack',
  },
  {
    icon: Handshake,
    title: 'Connect',
    text: 'Bring fresh produce closer to consumers and business customers.',
    image: '/distributor-1.jpg',
    alt: 'Supermarket shelves stocked with fresh vegetables',
  },
]

const values = [
  { title: 'Integrity', text: 'Honest relationships and transparent business practices.' },
  { title: 'Quality', text: 'Care and attention throughout our operations.' },
  { title: 'Innovation', text: 'Practical solutions that improve the vegetable value chain.' },
  { title: 'Sustainability', text: 'Responsible growth and reduced food waste.' },
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About VegInn"
        title="Bringing farms and kitchens closer together."
        intro="VegInn is a Rwandan agricultural enterprise working to create stronger connections between smallholder farmers and modern markets. Through fresh produce sourcing, improved post-harvest handling and convenient vegetable preparation, we aim to create value from the farm to the kitchen."
        image="/farmer-2.jpg"
        imageAlt="A farmer holding papers in a green vegetable field"
      >
        <Link href="/products" className="btn-primary px-6">
          Discover Our Products
        </Link>
        <Link href="/partners" className="btn-outline px-6">
          Partner With Us
        </Link>
      </PageHero>

      {/* Our story */}
      <section className="section bg-white" aria-labelledby="story">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
            <Image
              src="/farmer.jpg"
              alt="A farmer smiling as she works with a hoe among vegetables"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 id="story" className="text-3xl font-bold md:text-4xl">
              Good produce deserves a better journey.
            </h2>
            <Swoosh className="mt-3 w-28" />
            <div className="mt-5 grid gap-4 text-lg leading-relaxed text-muted-foreground">
              <p>
                Smallholder farmers grow valuable produce, yet limited market access and inadequate post-harvest
                handling can result in food waste and uncertain incomes. At the same time, households and businesses
                need convenient access to quality fresh vegetables.
              </p>
              <p>
                VegInn was created to bridge this gap, adding value through better sourcing, handling, preparation,
                packaging and distribution.
              </p>
              <p>VegInn Fresh is our consumer-facing product range, designed to make everyday cooking easier.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission and vision */}
      <section className="bg-forest py-12 text-white md:py-16" aria-label="Mission and vision">
        <div className="container-page grid gap-10 md:grid-cols-2 md:gap-0 md:divide-x md:divide-white/20">
          <div className="md:pr-12">
            <h2 className="text-2xl font-bold text-gold md:text-3xl">Our Mission</h2>
            <p className="mt-4 text-lg leading-relaxed text-white/90">
              To strengthen Rwanda&apos;s vegetable value chain by connecting smallholder farmers to market
              opportunities and making quality fresh vegetables more accessible and convenient for households and
              businesses.
            </p>
          </div>
          <div className="md:pl-12">
            <h2 className="text-2xl font-bold text-gold md:text-3xl">Our Vision</h2>
            <p className="mt-4 text-lg leading-relaxed text-white/90">
              To build a more connected, sustainable and efficient agricultural value chain where farmers, businesses
              and consumers benefit from the value of fresh produce.
            </p>
          </div>
        </div>
      </section>

      {/* How we create value */}
      <section className="section bg-cream" aria-labelledby="value">
        <div className="container-page">
          <SectionHeading id="value" title="How We Create Value" />
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {steps.map(({ icon: Icon, title, text, image, alt }, i) => (
              <li key={title} className="relative">
                {i < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute left-[calc(50%+2rem)] top-[7.5rem] hidden h-px w-[calc(100%-4rem+1.5rem)] border-t-2 border-dashed border-gold lg:block"
                  />
                )}
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                  <Image src={image} alt={alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                </div>
                <div className="relative -mt-6 flex justify-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-cream bg-forest text-gold">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                </div>
                <h3 className="mt-2 text-center text-xl font-semibold">
                  {i + 1}. {title}
                </h3>
                <p className="mt-1 text-center text-sm leading-relaxed text-muted-foreground">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Values */}
      <section className="section bg-white" aria-labelledby="values">
        <div className="container-page">
          <SectionHeading id="values" title="Our Values" />
          <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-border">
            {values.map((v) => (
              <li key={v.title} className="lg:px-6 lg:first:pl-0 lg:last:pr-0">
                <h3 className="text-xl font-semibold text-forest">{v.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{v.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-center">
            <Link href="/farmers" className="font-semibold text-forest underline decoration-gold decoration-2 underline-offset-4">
              Read about our farmers and impact
            </Link>
          </p>
        </div>
      </section>
    </>
  )
}
