// /components/section-heading.tsx
import { Leaf } from 'lucide-react'
import { Swoosh } from '@/components/swoosh'

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  intro?: string
  align?: 'left' | 'center'
  id?: string
  as?: 'h1' | 'h2'
}

export function SectionHeading({ eyebrow, title, intro, align = 'center', id, as = 'h2' }: SectionHeadingProps) {
  const Heading = as
  const centered = align === 'center'
  return (
    <div className={`mb-10 md:mb-12 ${centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}`}>
      {eyebrow && (
        <p className={`eyebrow mb-3 ${centered ? 'justify-center' : ''}`}>
          <Leaf size={14} className="text-sage" aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <Heading
        id={id}
        className={`font-bold leading-tight ${as === 'h1' ? 'text-4xl md:text-5xl' : 'text-3xl md:text-4xl'}`}
      >
        {title}
      </Heading>
      <Swoosh className={`mt-3 w-28 ${centered ? 'mx-auto' : ''}`} />
      {intro && <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{intro}</p>}
    </div>
  )
}
