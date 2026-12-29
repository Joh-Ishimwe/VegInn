// /app/farmers/page.tsx
import type { Metadata } from 'next'
import { HandCoins, CalendarCheck, GraduationCap, ClipboardCheck, Warehouse, Store, Check } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { SectionHeading } from '@/components/section-heading'
import { ImpactStats } from '@/components/impact-stats'
import { FarmerStory } from '@/components/farmer-story'
import { EcosystemMapClient } from '@/components/ecosystem-map-client'
import { FarmerForm } from '@/components/forms/farmer-form'

export const metadata: Metadata = {
  title: 'Farmers and Our Impact',
  description:
    'How VegInn works with smallholder farmers in Rwanda: guaranteed markets, fair and timely payment, training and post-harvest handling. Join our network.',
  alternates: { canonical: '/farmers' },
  openGraph: {
    title: 'Farmers and Our Impact | VegInn',
    description: 'Farmer partnerships, market access and quality improvement across Rwanda.',
    url: '/farmers',
    images: ['/farmer.jpg'],
  },
}

const pillars = [
  {
    icon: CalendarCheck,
    title: 'Farmer partnerships',
    text: 'Farmers agree volumes and prices with VegInn before harvest, so they can plan what to plant with a buyer already in place.',
  },
  {
    icon: Store,
    title: 'Market access',
    text: 'We connect farmers to supermarkets, restaurants and institutional buyers they could not easily reach on their own.',
  },
  {
    icon: GraduationCap,
    title: 'Quality improvement',
    text: 'Professional training and quality improvement programmes help farmers meet the standards modern buyers expect.',
  },
  {
    icon: Warehouse,
    title: 'Post-harvest handling',
    text: 'Proper collection, storage, sorting and grading reduce losses after harvest, so less of what farmers grow goes to waste.',
  },
]

export default function FarmersPage() {
  return (
    <>
      <PageHero
        eyebrow="Farmers & Impact"
        title="Growing better incomes with smallholder farmers"
        intro="Farmers are at the heart of VegInn. We give them a guaranteed market, fair pricing and timely payment, and we handle their produce professionally after harvest."
        image="/farmer-1.jpg"
        imageAlt="Smiling farmer holding freshly harvested red peppers"
      >
        <a href="#join" className="btn-primary">
          Join as a farmer
        </a>
      </PageHero>

      <ImpactStats title="Our impact so far" />

      <section className="section bg-white" aria-labelledby="pillars">
        <div className="container-page">
          <SectionHeading eyebrow="How farmers benefit" id="pillars" title="More than a buyer" />
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map(({ icon: Icon, title, text }) => (
              <li key={title} className="card p-6">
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

      <FarmerStory eyebrow="Farmer story" />

      <section className="section bg-cream" aria-labelledby="map-title">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Our network"
              id="map-title"
              title="From Rwamagana fields to Kigali markets"
              intro="Produce travels from partner farms to our packing centre, then on to retailers and customers in Kigali."
            />
            <ul className="grid gap-2 text-sm text-muted-foreground">
              <li>🥕 Partner farmers, Rwamagana</li>
              <li>🏭 Packing centre, Kimironko</li>
              <li>🏬 Retail partners, Kimironko</li>
            </ul>
          </div>
          <div className="overflow-hidden rounded-[2rem] border border-border shadow-lg">
            <EcosystemMapClient />
          </div>
        </div>
      </section>

      <section id="join" className="section bg-white" aria-labelledby="join-title">
        <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Join our network"
              id="join-title"
              title="Sell your vegetables to VegInn"
              intro="Fill in this short form and our team will call you to talk about what you grow and how we can work together."
            />
            <ul className="grid gap-3 text-sm">
              {[
                { icon: HandCoins, text: 'Guaranteed market and fair, timely payment' },
                { icon: ClipboardCheck, text: 'Volumes and prices agreed before harvest' },
                { icon: GraduationCap, text: 'Training and quality support' },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3">
                  <Icon size={18} className="text-forest" aria-hidden="true" />
                  <span>{text}</span>
                </li>
              ))}
              <li className="flex items-center gap-3 text-muted-foreground">
                <Check size={18} className="text-forest" aria-hidden="true" />
                No email? Just leave your phone number.
              </li>
            </ul>
          </div>
          <div className="card p-6 md:p-8">
            <FarmerForm />
          </div>
        </div>
      </section>
    </>
  )
}
