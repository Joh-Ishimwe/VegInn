// /components/footer.tsx
import Link from 'next/link'
import Image from 'next/image'
import { Mail, Phone, MapPin, Globe } from 'lucide-react'
import { navLinks, moreLinks, site, whatsappLink, generalWhatsappMessage } from '@/lib/site'
import { SocialIcons } from '@/components/social-icons'
import { WhatsAppIcon } from '@/components/whatsapp-float'
import { Swoosh } from '@/components/swoosh'

const linkClass = 'text-white/80 transition-colors hover:text-gold'

export function Footer() {
  const year = new Date().getFullYear()
  const quickLinks = [...navLinks, moreLinks[0]]

  return (
    <footer className="mt-auto border-t-4 border-gold bg-forest text-white">
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.1fr_0.9fr]">
        <div>
          <Image
            src="/brand/veginn-logo-white.png"
            alt="VegInn"
            width={1008}
            height={461}
            loading="eager"
            className="h-20 w-auto"
          />
          <p className="tagline mt-4 text-xl text-white">{site.tagline}</p>
          <Swoosh className="mt-2 w-24" />
          <p className="mt-4 max-w-xs text-sm text-white/75">
            Connecting farmers to markets and bringing fresh vegetables closer to homes and businesses.
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="mb-4 font-heading text-sm font-semibold uppercase tracking-wider text-gold">Quick links</h2>
          <ul className="grid gap-2 text-sm">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-4 font-heading text-sm font-semibold uppercase tracking-wider text-gold">Contact</h2>
          <ul className="grid gap-3 text-sm">
            <li>
              <a href={site.phoneHref} className={`inline-flex items-center gap-2 ${linkClass}`}>
                <Phone size={16} className="text-gold" aria-hidden="true" /> {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className={`inline-flex items-center gap-2 ${linkClass}`}>
                <Mail size={16} className="text-gold" aria-hidden="true" /> {site.email}
              </a>
            </li>
            <li>
              <a href={`https://${site.website}`} className={`inline-flex items-center gap-2 ${linkClass}`}>
                <Globe size={16} className="text-gold" aria-hidden="true" /> {site.website}
              </a>
            </li>
            <li className="inline-flex items-center gap-2 text-white/80">
              <MapPin size={16} className="text-gold" aria-hidden="true" /> {site.location}
            </li>
            <li>
              <a
                href={whatsappLink(generalWhatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 ${linkClass}`}
              >
                <WhatsAppIcon size={16} /> Chat on WhatsApp
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="mb-4 font-heading text-sm font-semibold uppercase tracking-wider text-gold">Follow us</h2>
          <SocialIcons />
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="container-page flex flex-col gap-3 py-5 text-sm text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.company}. All rights reserved. VegInn is a brand of {site.company}.
          </p>
          <ul className="flex gap-5">
            <li>
              <Link href="/privacy" className="hover:text-gold hover:underline">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-gold hover:underline">
                Terms of Use
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
