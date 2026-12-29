// /components/page-hero.tsx
// Shared top banner for inner pages: title on the left, an optional photo on the right.
import Image from 'next/image'
import { Leaf } from 'lucide-react'

interface PageHeroProps {
  eyebrow: string
  title: string
  intro: string
  image?: string
  imageAlt?: string
  children?: React.ReactNode
}

export function PageHero({ eyebrow, title, intro, image, imageAlt, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-border/60 bg-gradient-to-b from-cream to-white">
      <div className={`container-page grid items-center gap-10 py-12 md:py-16 lg:py-20 ${image ? 'md:grid-cols-2' : ''}`}>
        <div>
          <p className="eyebrow mb-4">
            <Leaf size={14} className="text-sage" aria-hidden="true" />
            {eyebrow}
          </p>
          <h1 className="text-4xl font-bold leading-tight md:text-5xl">{title}</h1>
          <span aria-hidden="true" className="mt-5 block h-1 w-16 rounded-full bg-gold" />
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{intro}</p>
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
        {image && (
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-xl">
            <Image
              src={image}
              alt={imageAlt ?? ''}
              fill
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        )}
      </div>
    </section>
  )
}
