// /app/contact/page.tsx
import Link from 'next/link'
import { Phone, Mail, MapPin } from 'lucide-react'
import { site, whatsappLink, generalWhatsappMessage } from '@/lib/site'
import { ContactForm } from '@/components/forms/contact-form'
import { WhatsAppIcon } from '@/components/whatsapp-float'
import { SocialIcons } from '@/components/social-icons'
import { Swoosh } from '@/components/swoosh'

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-border/60 bg-cream">
        <div className="container-page py-10 md:py-12">
          <h1 className="text-4xl font-bold leading-tight md:text-5xl">Let&apos;s get in touch.</h1>
          <Swoosh className="mt-4 w-28" />
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Have a question about our products, customized orders or business partnerships? We would love to hear from
            you.
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-page grid items-stretch gap-8 lg:grid-cols-2">
          <div className="card flex flex-col gap-6 p-6 md:p-8">
            <ul className="grid gap-5">
              <li>
                <a
                  href={whatsappLink(generalWhatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 hover:text-forest"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest text-gold">
                    <WhatsAppIcon size={20} />
                  </span>
                  <span>
                    <span className="block text-sm text-muted-foreground">WhatsApp</span>
                    <span className="font-semibold">Chat with VegInn</span>
                  </span>
                </a>
              </li>
              <li>
                <a href={site.phoneHref} className="flex items-center gap-4 hover:text-forest">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest text-gold">
                    <Phone size={20} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm text-muted-foreground">Telephone</span>
                    <span className="font-semibold">{site.phoneDisplay}</span>
                  </span>
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="flex items-center gap-4 hover:text-forest">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest text-gold">
                    <Mail size={20} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm text-muted-foreground">Email</span>
                    <span className="font-semibold">{site.email}</span>
                  </span>
                </a>
              </li>
              <li className="flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest text-gold">
                  <MapPin size={20} aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm text-muted-foreground">Location</span>
                  <span className="font-semibold">{site.location}</span>
                </span>
              </li>
            </ul>

            <div className="border-t border-border pt-5">
              <p className="mb-3 text-sm font-medium">Follow VegInn</p>
              <div className="inline-block rounded-xl bg-forest p-2 text-white">
                <SocialIcons />
              </div>
            </div>

            <p className="mt-auto text-sm text-muted-foreground">
              Looking for business supply?{' '}
              <Link href="/partners#partnership-form" className="font-semibold text-forest underline">
                See Business Partnerships
              </Link>
              .
            </p>
          </div>

          <div className="card p-6 md:p-8">
            <h2 className="mb-6 text-2xl font-bold">Send Us a Message</h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  )
}
