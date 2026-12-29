// /lib/site.ts
//
// SINGLE SOURCE OF TRUTH for company details, navigation and WhatsApp.
// Change a phone number or a social link here and every page updates.

export const site = {
  name: 'VegInn',
  productLine: 'VegInn Fresh',
  tagline: 'Freshness, prepared for life.',
  url: 'https://veginn.rw',
  description:
    'VegInn connects Rwandan smallholder farmers to modern markets and brings ready-to-cook VegInn Fresh vegetables to homes and businesses in Kigali.',
  phoneDisplay: '0786 866 111',
  phoneHref: 'tel:+250786866111',
  /**
   * WhatsApp number in international format, digits only (no +, spaces or dashes).
   * Confirm this number has WhatsApp before going live.
   */
  whatsappNumber: '250786866111',
  email: 'info@veginn.rw',
  website: 'veginn.rw',
  /** Company that operates VegInn. Add registration or address details here if needed. */
  company: 'JOH Ltd',
  location: 'Kigali, Rwanda',
  social: {
    instagram: 'https://www.instagram.com/veg__inn',
    linkedin: 'https://www.linkedin.com/in/veginn',
    tiktok: 'https://www.tiktok.com/@veg_inn',
  },
}

export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Our Products' },
  { href: '/custom-orders', label: 'Custom Orders' },
  { href: '/about', label: 'About Us' },
  { href: '/partners', label: 'Business Partnerships' },
  { href: '/contact', label: 'Contact' },
] as const

/** Pages kept out of the main menu but linked from the footer and the About page. */
export const moreLinks = [
  { href: '/farmers', label: 'Farmers & Impact' },
  { href: '/privacy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms of Use' },
] as const

/** Build a WhatsApp click-to-chat link with a pre-filled message. */
export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export interface CustomOrderDetails {
  vegetables: string
  quantityKg: string
  cutting: string
  notes?: string
  name?: string
}

/** WhatsApp message built from the custom order form. */
export function customOrderMessage(d: CustomOrderDetails) {
  const lines = [
    'Hello VegInn, I would like to request a custom order.',
    '',
    `Vegetables: ${d.vegetables}`,
    `Quantity: ${d.quantityKg} kg`,
    `Cutting style: ${d.cutting}`,
  ]
  if (d.notes?.trim()) lines.push(`Additional requirements: ${d.notes.trim()}`)
  if (d.name?.trim()) lines.push(`Name: ${d.name.trim()}`)
  lines.push('', 'Please confirm availability, price and delivery details.')
  return lines.join('\n')
}

export const customOrderWhatsappMessage =
  'Hello VegInn, I would like to order larger custom packs (a single vegetable or a mix). Please share the available options, prices and delivery details.'

export const generalWhatsappMessage =
  'Hello VegInn, I would like to ask about VegInn Fresh vegetables.'
