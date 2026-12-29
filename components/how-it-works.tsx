// /components/how-it-works.tsx
import { Rows3, Check, CookingPot, type LucideIcon } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

const steps: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Rows3,
    title: 'Choose your vegetables',
    text: 'Select a ready-to-cook mix or build a custom order.',
  },
  {
    icon: Check,
    title: 'Place your order',
    text: 'Send your request on WhatsApp and confirm the details.',
  },
  {
    icon: CookingPot,
    title: 'Enjoy fresh ingredients',
    text: 'Spend less time preparing and more time cooking.',
  },
]

export function HowItWorks() {
  return (
    <section className="section bg-white" aria-labelledby="how-it-works-title">
      <div className="container-page">
        <SectionHeading id="how-it-works-title" title="How It Works" />
        <ol className="grid gap-8 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-border">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="flex flex-col items-center gap-3 px-6 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-forest text-gold">
                <Icon size={20} aria-hidden="true" />
              </span>
              <h3 className="text-lg font-bold">
                <span className="sr-only">Step {i + 1}: </span>
                {title}
              </h3>
              <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
