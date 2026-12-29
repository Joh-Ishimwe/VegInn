// /components/impact-stats.tsx
import { Users, MapPinned, Store } from 'lucide-react'
import { impactStats, shouldShow } from '@/lib/impact'

const icons = [Users, MapPinned, Store]

export function ImpactStats({ title = 'Our Impact', intro }: { title?: string; intro?: string }) {
  if (!shouldShow(impactStats.verified)) return null

  return (
    <section className="relative overflow-hidden bg-forest py-16 text-white md:py-20" aria-labelledby="impact-title">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-sage/20 blur-3xl"
      />
      <div className="container-page relative">
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="impact-title" className="text-3xl font-bold text-white md:text-4xl">
            {title}
          </h2>
          <span aria-hidden="true" className="mx-auto mt-4 block h-1 w-16 rounded-full bg-gold" />
          {intro && <p className="mt-5 text-lg text-white/85">{intro}</p>}
        </div>
        <dl className="mt-12 grid gap-6 sm:grid-cols-3">
          {impactStats.items.map((item, i) => {
            const Icon = icons[i % icons.length]
            return (
              <div key={item.label} className="flex flex-col items-center rounded-2xl bg-white/10 px-6 py-8 text-center">
                <Icon size={28} className="mb-3 text-gold" aria-hidden="true" />
                {/* dt comes first in the HTML (required), CSS order shows the number first */}
                <dt className="order-last mt-2 text-white/85">{item.label}</dt>
                <dd className="font-heading text-5xl font-bold">
                  {item.value.toLocaleString('en-US')}
                  {item.suffix}
                </dd>
              </div>
            )
          })}
        </dl>
      </div>
    </section>
  )
}
