// /app/partners/page.tsx
import Image from 'next/image'
import Link from 'next/link'
import { Sprout, Warehouse, ClipboardCheck, Scissors, CalendarCheck, Truck, Store, UtensilsCrossed, School, Phone, Mail } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { SectionHeading } from '@/components/section-heading'
import { PartnershipForm } from '@/components/forms/partnership-form'
import { site } from '@/lib/site'

const services = [
  { icon: Sprout, title: 'Fresh produce sourcing', text: 'Vegetables sourced directly from our network of smallholder farmers, with volumes planned before harvest.' },
  { icon: Warehouse, title: 'Produce aggregation', text: 'We collect from many farms and consolidate at our aggregation point, so you deal with one reliable supplier.' },
  { icon: ClipboardCheck, title: 'Sorting, grading and handling', text: 'Produce is sorted, graded, cleaned and packed using professional post-harvest handling practices.' },
  { icon: Scissors, title: 'Bulk vegetable preparation', text: 'Washed and chopped vegetables in bulk for kitchens that want to save preparation time.' },
  { icon: CalendarCheck, title: 'Consistent supply arrangements', text: 'Agreed volumes and schedules, with competitive pricing and flexible terms.' },
  { icon: Truck, title: 'Distribution partnerships', text: 'Reliable delivery and professional customer support for retail and institutional buyers.' },
]

const audiences = [
  { icon: Store, title: 'Supermarkets and grocery retailers', text: 'Consistent, well-presented produce for your shelves, plus VegInn Fresh packs for shoppers who want convenience.' },
  { icon: UtensilsCrossed, title: 'Restaurants and hotels', text: 'Quality vegetables and bulk preparation so your kitchen team can focus on cooking.' },
  { icon: School, title: 'Institutions', text: 'Dependable volumes for schools, hospitals and company canteens.' },
]

export default function PartnersPage() {
  return (
    <>
      <PageHero
        eyebrow="Business Partnerships"
        title="Reliable fresh vegetable supply for your business"
        intro="We supply supermarkets, restaurants, hotels and institutions with sorted, graded fresh produce and prepared vegetables, sourced from smallholder farmers we work with directly."
        image="/vegetables-3.png"
        imageAlt="Crates of sorted fresh vegetables ready for delivery"
      >
        <a href="#partnership-form" className="btn-primary">
          Partner With VegInn
        </a>
        <a href={site.phoneHref} className="btn-outline">
          <Phone size={16} aria-hidden="true" /> {site.phoneDisplay}
        </a>
      </PageHero>

      <section className="section bg-white" aria-labelledby="services">
        <div className="container-page">
          <SectionHeading eyebrow="What we offer" id="services" title="From sourcing to delivery" />
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-2xl border border-border/70 bg-cream p-6">
                <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-forest text-white">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-cream" aria-labelledby="who">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-xl">
            <Image
              src="/distributor-1.jpg"
              alt="Supermarket shelves stocked with fresh vegetables"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <SectionHeading align="left" eyebrow="Who we work with" id="who" title="Built for businesses that need consistency" />
            <ul className="grid gap-5">
              {audiences.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sage-light text-forest">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-semibold">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="partnership-form" className="section bg-white" aria-labelledby="form-title">
        <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Get started"
              id="form-title"
              title="Partner With VegInn"
              intro="Tell us about your business and what you need. Our team will contact you to discuss volumes, pricing and delivery."
            />
            <div className="grid gap-3 text-sm">
              <a href={site.phoneHref} className="inline-flex items-center gap-2 font-medium text-forest hover:underline">
                <Phone size={16} aria-hidden="true" /> {site.phoneDisplay}
              </a>
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 font-medium text-forest hover:underline">
                <Mail size={16} aria-hidden="true" /> {site.email}
              </a>
            </div>
            <p className="mt-6 rounded-2xl bg-sage-light p-5 text-sm text-charcoal">
              Are you a farmer who wants to sell to VegInn?{' '}
              <Link href="/farmers#join" className="font-semibold text-forest underline">
                Join our farmer network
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
