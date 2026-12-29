// /components/cta-band.tsx
import Link from 'next/link'

export function CtaBand({
  title = "Let's bring freshness closer.",
  text = 'Order VegInn Fresh for your home, or talk to us about reliable supply for your business.',
}: {
  title?: string
  text?: string
}) {
  return (
    <section className="section" aria-labelledby="cta-title">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[2rem] bg-forest px-6 py-14 text-center text-white md:px-12">
          <div aria-hidden="true" className="pointer-events-none absolute -left-16 -bottom-16 h-56 w-56 rounded-full bg-sage/25 blur-2xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gold/25 blur-2xl" />
          <h2 id="cta-title" className="tagline relative text-3xl text-white md:text-5xl">
            {title}
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-lg text-white/85">{text}</p>
          <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/products" className="btn bg-gold text-charcoal hover:bg-[#d8922c]">
              Shop VegInn Fresh
            </Link>
            <Link href="/partners#partnership-form" className="btn border-2 border-white text-white hover:bg-white hover:text-forest">
              Partner With Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
