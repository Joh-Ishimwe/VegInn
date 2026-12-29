import Link from 'next/link'
import Image from 'next/image'

export default function NotFound() {
  return (
    <section className="section">
      <div className="container-page flex flex-col items-center text-center">
        <Image src="/brand/veginn-fresh-logo-header.png" alt="" width={568} height={226} className="h-16 w-auto" />
        <h1 className="mt-8 text-4xl font-bold md:text-5xl">This page could not be found</h1>
        <p className="mt-4 max-w-md text-lg text-muted-foreground">
          The page may have moved. Try one of these instead.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-primary">Go to the home page</Link>
          <Link href="/products" className="btn-outline">Browse products</Link>
          <Link href="/contact" className="btn-outline">Contact us</Link>
        </div>
      </div>
    </section>
  )
}
