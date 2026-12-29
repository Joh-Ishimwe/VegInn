// /components/farmer-story.tsx
import Image from 'next/image'
import { Quote } from 'lucide-react'
import { farmerStory, shouldShow } from '@/lib/impact'
import { SectionHeading } from '@/components/section-heading'

export function FarmerStory({ eyebrow = 'Farmer Stories' }: { eyebrow?: string }) {
  if (!shouldShow(farmerStory.verified)) return null

  return (
    <section className="section bg-white" aria-labelledby="farmer-story-title">
      <div className="container-page">
        <SectionHeading eyebrow={eyebrow} title="Growing with a guaranteed market" id="farmer-story-title" />

        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
            <Image
              src={farmerStory.image}
              alt={`${farmerStory.name}, a farmer in ${farmerStory.location}`}
              fill
              loading="eager"
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>

          <figure>
            <Quote size={40} className="text-gold" aria-hidden="true" />
            <blockquote className="tagline mt-3 text-2xl leading-relaxed text-forest md:text-3xl">
              &ldquo;{farmerStory.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-5">
              <span className="block font-heading text-lg font-semibold text-charcoal">{farmerStory.name}</span>
              <span className="text-sm text-muted-foreground">Farmer, {farmerStory.location}</span>
            </figcaption>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-cream p-5">
                <p className="mb-1 text-xs font-bold uppercase tracking-wider text-muted-foreground">Before VegInn</p>
                <p className="text-sm leading-relaxed">{farmerStory.before}</p>
              </div>
              <div className="rounded-2xl border-l-4 border-forest bg-sage-light p-5">
                <p className="mb-1 text-xs font-bold uppercase tracking-wider text-forest">With VegInn</p>
                <p className="text-sm leading-relaxed">{farmerStory.after}</p>
              </div>
            </div>
          </figure>
        </div>
      </div>
    </section>
  )
}
