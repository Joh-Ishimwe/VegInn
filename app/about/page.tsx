// /app/about/page.tsx
import Link from 'next/link'
import { ShieldCheck, Sprout, HeartHandshake, Users, Warehouse, Truck, Scissors } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { SectionHeading } from '@/components/section-heading'
import { CtaBand } from '@/components/cta-band'

const story = [
  {
    icon: Users,
    title: 'Our relationship with farmers',
    text: 'We work directly with smallholder farmers, including in Rwamagana District. Volumes and prices are agreed before harvest, so farmers plant with a market already in place and are paid fairly and on time. We also support them with training and quality improvement.',
  },
  {
    icon: Warehouse,
    title: 'Post-harvest handling',
    text: 'Produce is collected and brought to our aggregation point, where it is sorted, graded, cleaned and packed. Careful handling after harvest means less waste and better quality for buyers.',
  },
  {
    icon: Truck,
    title: 'Market access and distribution',
    text: 'We supply supermarkets, restaurants and institutional buyers in Kigali with consistent volumes, competitive pricing and reliable delivery.',
  },
  {
    icon: Scissors,
    title: 'Expanding into convenient fresh food',
    text: 'VegInn Fresh is our ready-to-cook range: vegetables from the same farmers, washed, chopped and packed ready to cook for households and busy professionals.',
  },
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About VegInn"
        title="Freshness, from the farm to your kitchen"
        intro="VegInn is a Rwandan agricultural enterprise strengthening the vegetable value chain. We connect smallholder farmers to modern markets through aggregation, post-harvest handling, value addition and distribution."
        image="/farmer-2.jpg"
        imageAlt="A farmer reviewing plans in a green vegetable field"
      >
        <Link href="/farmers" className="btn-primary">
          Meet our farmers
        </Link>
        <Link href="/products" className="btn-outline">
          Explore VegInn Fresh
        </Link>
      </PageHero>

      {/* Why VegInn exists */}
      <section className="section bg-white" aria-labelledby="why-exists">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading align="left" eyebrow="Why we exist" id="why-exists" title="A bridge between farms and modern markets" />
            <div className="grid gap-4 text-lg leading-relaxed text-muted-foreground">
              <p>
                Many smallholder farmers grow good vegetables but sell them in a rush at harvest, without a plan or a
                guaranteed buyer. Meanwhile, supermarkets, restaurants and institutions need reliable, consistent
                supply.
              </p>
              <p>
                VegInn sits between the two. We aggregate produce from farmers, handle it professionally after harvest
                and distribute it to modern retail markets, so farmers earn stable incomes and buyers get the
                quality they need.
              </p>
            </div>
          </div>
          <div className="grid gap-5">
            <div className="rounded-2xl bg-forest p-7 text-white">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-gold-light">Our vision</p>
              <p className="text-lg leading-relaxed">
                To build a resilient and inclusive vegetable value chain where farmers earn sustainable incomes and
                retailers access consistent, high-quality produce.
              </p>
            </div>
            <div className="rounded-2xl bg-sage-light p-7">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-forest">Our mission</p>
              <p className="text-lg leading-relaxed text-charcoal">
                To empower smallholder farmers through structured market access and professional agricultural
                practices, while meeting the growing demand for quality vegetables in Rwanda&apos;s modern retail
                sector.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="section bg-cream" aria-labelledby="how-we-work">
        <div className="container-page">
          <SectionHeading eyebrow="How we work" id="how-we-work" title="Our agricultural value-chain mission" />
          <ul className="grid gap-6 md:grid-cols-2">
            {story.map(({ icon: Icon, title, text }) => (
              <li key={title} className="card flex gap-5 p-6">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-forest text-white">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Values */}
      <section className="section bg-cream" aria-labelledby="values">
        <div className="container-page">
          <SectionHeading eyebrow="Our values" id="values" title="What guides us" />
          <ul className="grid gap-6 md:grid-cols-3">
            {[
              { icon: ShieldCheck, title: 'Integrity', text: 'Fair pricing, transparent operations and honest relationships with all partners.' },
              { icon: Sprout, title: 'Quality', text: 'High standards in produce handling and customer satisfaction, from procurement to delivery.' },
              { icon: HeartHandshake, title: 'Impact', text: 'Sustainable growth that benefits farmers, retailers, consumers and communities.' },
            ].map(({ icon: Icon, title, text }) => (
              <li key={title} className="card p-7 text-center">
                <Icon size={36} className="mx-auto mb-3 text-forest" aria-hidden="true" />
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-muted-foreground">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
