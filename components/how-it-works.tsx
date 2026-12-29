// /components/how-it-works.tsx
import { Sprout, Truck, ClipboardCheck, ShoppingBasket, type LucideIcon } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

const steps: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Sprout,
    title: 'Farmers grow',
    text: 'Smallholder farmers grow vegetables and agree on volumes and prices with VegInn before harvest.',
  },
  {
    icon: Truck,
    title: 'VegInn aggregates',
    text: 'We collect the produce and bring it together at our aggregation point.',
  },
  {
    icon: ClipboardCheck,
    title: 'Quality and preparation',
    text: 'Produce is sorted, graded, cleaned and packed. For VegInn Fresh, vegetables are also chopped and packed ready to cook.',
  },
  {
    icon: ShoppingBasket,
    title: 'Customers receive',
    text: 'Supermarkets, restaurants, institutions and households receive fresh, consistent supply.',
  },
]

export function HowItWorks() {
  return (
    <section className="section bg-cream" aria-labelledby="how-it-works-title">
      <div className="container-page">
        <SectionHeading
          eyebrow="How It Works"
          title="From the farm to your kitchen in four steps"
          id="how-it-works-title"
        />
        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="card relative p-6">
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest text-white">
                  <step.icon size={22} aria-hidden="true" />
                </span>
                <span className="font-heading text-3xl font-bold text-sage-dark" aria-hidden="true">
                  0{i + 1}
                </span>
              </div>
              <h3 className="text-lg font-semibold">
                <span className="sr-only">Step {i + 1}: </span>
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
