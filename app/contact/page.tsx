// /app/contact/page.tsx
import Link from 'next/link'
import { Phone, Mail, MapPin, Handshake } from 'lucide-react'
import { site, whatsappLink, generalWhatsappMessage } from '@/lib/site'
import { SectionHeading } from '@/components/section-heading'
import { ContactForm } from '@/components/forms/contact-form'
import { WhatsAppIcon } from '@/components/whatsapp-float'
import { SocialIcons } from '@/components/social-icons'

export default function ContactPage() {
  return (
    <section className="section bg-gradient-to-b from-cream to-white">
      <div className="container-page">
        <SectionHeading
          as="h1"
          eyebrow="Contact Us"
          title="We'd love to hear from you"
          intro="Whether you want to order VegInn Fresh, ask a question or discuss a partnership, our team is here to help."
        />

        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="grid h-fit gap-4">
            <a
              href={whatsappLink(generalWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl bg-[#1f7a4d] p-5 text-white transition-colors hover:bg-[#17603c]"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/15">
                <WhatsAppIcon size={24} />
              </span>
              <span>
                <span className="block font-heading text-lg font-semibold">Chat on WhatsApp</span>
                <span className="text-sm text-white">The fastest way to order or ask a question</span>
              </span>
            </a>

            <ul className="card grid gap-5 p-6">
              <li>
                <a href={site.phoneHref} className="flex items-center gap-4 hover:text-forest">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sage-light text-forest"><Phone size={20} aria-hidden="true" /></span>
                  <span><span className="block text-sm text-muted-foreground">Phone</span><span className="font-semibold">{site.phoneDisplay}</span></span>
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="flex items-center gap-4 hover:text-forest">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sage-light text-forest"><Mail size={20} aria-hidden="true" /></span>
                  <span><span className="block text-sm text-muted-foreground">Email</span><span className="font-semibold">{site.email}</span></span>
                </a>
              </li>
              <li className="flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sage-light text-forest"><MapPin size={20} aria-hidden="true" /></span>
                <span><span className="block text-sm text-muted-foreground">Location</span><span className="font-semibold">{site.location}</span></span>
              </li>
            </ul>

            <div className="rounded-2xl bg-forest p-6 text-white">
              <Handshake size={24} className="text-gold" aria-hidden="true" />
              <h2 className="mt-3 text-xl font-semibold text-white">Business partnerships</h2>
              <p className="mt-2 text-sm text-white/85">
                Supermarket, restaurant, hotel or institution? Tell us what you need and we will prepare a supply proposal.
              </p>
              <Link href="/partners#partnership-form" className="btn-light mt-4">
                Partner With VegInn
              </Link>
              <div className="mt-6 border-t border-white/15 pt-5">
                <p className="mb-3 text-sm font-medium">Follow VegInn</p>
                <SocialIcons />
              </div>
            </div>
          </div>

          <div className="card p-6 md:p-8">
            <h2 className="mb-6 text-2xl font-semibold">Send us a message</h2>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  )
}
