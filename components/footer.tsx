// /components/footer.tsx
import Link from 'next/link'
import Image from 'next/image'
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react'
import { navLinks, site, whatsappLink, generalWhatsappMessage } from '@/lib/site'
import { SocialIcons } from '@/components/social-icons'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="mt-auto bg-forest text-white">
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Image
            src="/brand/veginn-logo-on-green.png"
            alt="VegInn"
            width={290}
            height={164}
            className="h-20 w-auto rounded-xl"
          />
          <p className="tagline mt-4 text-lg text-white/90">{site.tagline}</p>
          <p className="mt-2 text-sm text-white/75">
            Connecting smallholder farmers to markets, and fresh vegetables to your kitchen.
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="mb-4 font-heading text-sm font-semibold uppercase tracking-wider text-white">Explore</h2>
          <ul className="grid gap-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-white/80 hover:text-white hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-4 font-heading text-sm font-semibold uppercase tracking-wider text-white">Contact</h2>
          <ul className="grid gap-3 text-sm">
            <li>
              <a href={site.phoneHref} className="inline-flex items-center gap-2 text-white/80 hover:text-white">
                <Phone size={16} aria-hidden="true" /> {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 text-white/80 hover:text-white">
                <Mail size={16} aria-hidden="true" /> {site.email}
              </a>
            </li>
            <li className="inline-flex items-center gap-2 text-white/80">
              <MapPin size={16} aria-hidden="true" /> {site.location}
            </li>
            <li>
              <a
                href={whatsappLink(generalWhatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-white/80 hover:text-white"
              >
                <MessageCircle size={16} aria-hidden="true" /> Chat on WhatsApp
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="mb-4 font-heading text-sm font-semibold uppercase tracking-wider text-white">Follow us</h2>
          <SocialIcons />
          <Link href="/partners#partnership-form" className="btn-light mt-6">
            Partner With VegInn
          </Link>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="container-page flex flex-col gap-3 py-5 text-sm text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} VegInn. All rights reserved.</p>
          <ul className="flex gap-5">
            <li><Link href="/privacy" className="hover:text-white hover:underline">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-white hover:underline">Terms of Use</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
