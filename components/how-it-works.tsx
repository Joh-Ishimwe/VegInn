// /components/how-it-works.tsx
import { ShoppingBasket, ShoppingCart, CookingPot, type LucideIcon } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

const steps: { icon: LucideIcon; title: string }[] = [
  { icon: ShoppingBasket, title: 'Choose your vegetables' },
  { icon: ShoppingCart, title: 'Place your order' },
  { icon: CookingPot, title: 'Enjoy fresh, ready-to-cook ingredients' },
]

export function HowItWorks() {
  return (
    <section className="section bg-white" aria-labelledby="how-it-works-title">
      <div className="container-page">
        <SectionHeading id="how-it-works-title" title="How It Works" />
        <ol className="grid gap-8 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-border">
          {steps.map(({ icon: Icon, title }, i) => (
            <li key={title} className="flex flex-col items-center gap-4 px-6 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-forest text-gold">
                <Icon size={30} aria-hidden="true" />
              </span>
              <h3 className="text-lg font-bold">
                <span className="sr-only">Step {i + 1}: </span>
                {title}
              </h3>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
