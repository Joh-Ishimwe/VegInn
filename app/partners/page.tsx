// /app/partners/page.tsx
import Image from 'next/image'
import Link from 'next/link'
import { Sprout, ClipboardCheck, Scissors, Package, CalendarCheck, Truck, ArrowRight } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { SectionHeading } from '@/components/section-heading'
import { PartnershipForm } from '@/components/forms/partnership-form'

const audiences = [
  {
    image: '/products/connect-delivery.jpg',
    alt: 'A delivery driver handing a crate of VegInn Fresh packs to a supermarket worker',
    title: 'Supermarkets & Grocery Retailers',
    text: 'Fresh produce and branded, ready-to-cook vegetable packages for modern retail shelves.',
  },
  {
    image: '/products/bulk-packs.jpg',
    alt: 'Large bags of chopped vegetables with VegInn Fresh stickers',
    title: 'Restaurants & Hotels',
    text: 'Customized vegetable preparation that helps commercial kitchens reduce preparation time.',
  },
  {
    image: '/products/custom-order-packs.jpg',
    alt: 'Rows of VegInn Fresh packs ready for bulk orders',
    title: 'Caterers & Event Businesses',
    text: 'Bulk vegetable orders prepared according to specific event requirements.',
  },
  {
    image: '/products/school-kitchen.jpg',
    alt: 'A school kitchen cook preparing vegetables, beside large VegInn Fresh bags of carrots, peas and green beans',
    title: 'Schools & Institutions',
    text: 'Vegetable supply arrangements tailored to institutional requirements.',
  },
]

const solutions = [
  { icon: Sprout, label: 'Fresh vegetable sourcing' },
  { icon: ClipboardCheck, label: 'Sorting and grading' },
  { icon: Scissors, label: 'Customized bulk preparation' },
  { icon: Package, label: 'Branded retail packaging' },
  { icon: CalendarCheck, label: 'Recurring supply arrangements' },
  { icon: Truck, label: 'Distribution coordination' },
]

export default function PartnersPage() {
  return (
    <>
      <PageHero
        eyebrow="Business Partnerships"
        title="Your fresh produce supply partner."
        intro="VegInn works to simplify vegetable sourcing and preparation for businesses. Whether you need fresh produce, bulk prepared vegetables or VegInn Fresh retail packages, we can discuss supply solutions tailored to your operations."
        image="/partnership-hero.jpg"
        imageAlt="A business handshake in front of a chilled display of VegInn Fresh packs"
      >
        <a href="#partnership-form" className="btn-primary px-6">
          Request a Supply Proposal <ArrowRight size={18} aria-hidden="true" />
        </a>
        <Link href="/contact" className="btn-outline px-6">
          Contact Our Team
        </Link>
      </PageHero>

      <section className="section bg-white" aria-labelledby="who">
        <div className="container-page">
          <SectionHeading id="who" title="Who We Serve" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {audiences.map((a) => (
              <article key={a.title} className="card overflow-hidden">
                <div className="relative aspect-[4/3]">
                  <Image src={a.image} alt={a.alt} fill loading="eager" sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-semibold">{a.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{a.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-cream" aria-labelledby="solutions">
        <div className="container-page">
          <SectionHeading id="solutions" title="Our Supply Solutions" />
          <ul className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {solutions.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3 rounded-xl border border-border/80 bg-white p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest text-gold">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <span className="font-medium">{label}</span>
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-6 max-w-2xl text-center text-sm text-muted-foreground">
            Volumes, prices and availability are discussed and agreed with each partner.
          </p>
        </div>
      </section>

      <section id="partnership-form" className="section bg-white" aria-labelledby="form-title">
        <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading
              align="left"
              id="form-title"
              title="Let's discuss your business needs."
              intro="Tell us about your business, the products you need and your expected volumes. We will contact you to discuss a suitable supply arrangement."
            />
            <p className="rounded-xl bg-cream p-5 text-sm text-charcoal">
              Are you a farmer who would like to supply VegInn?{' '}
              <Link href="/farmers#join" className="font-semibold text-forest underline">
                Tell us about your farm
              </Link>
              .
            </p>
          </div>
          <div className="card p-6 md:p-8">
            <PartnershipForm />
          </div>
        </div>
      </section>
    </>
  )
}
