// /lib/form-schemas.ts
//
// Validation rules shared by the browser forms and the API routes, so the
// rules can never drift apart. The server always re-checks: browser checks
// are only for convenience.
import { z } from 'zod'

export const businessCategories = [
  'Supermarket or grocery retailer',
  'Restaurant or hotel',
  'Caterer or event business',
  'School or institution',
  'Produce distributor',
  'Other',
] as const

export const supplyFrequencies = ['One-time', 'Daily', 'Weekly', 'Other'] as const

const phone = z
  .string()
  .trim()
  .min(9, 'Please enter a valid phone number')
  .max(30, 'Phone number is too long')
  .regex(/^[+\d][\d\s()-]*$/, 'Please use digits, spaces or + only')

const optionalText = (max: number, label: string) =>
  z.string().trim().max(max, `${label} is too long`).optional().or(z.literal(''))

export const businessPartnerSchema = z.object({
  partnerType: z.literal('business'),
  businessName: z.string().trim().min(2, 'Please enter your business name').max(150, 'Business name is too long'),
  contactPerson: z.string().trim().min(2, 'Please enter a contact name').max(100, 'Name is too long'),
  email: z.string().trim().email('Please enter a valid email address'),
  phone,
  businessCategory: z.enum(businessCategories, { error: 'Please choose a business category' }),
  productsRequired: z
    .string()
    .trim()
    .min(3, 'Please tell us which products or services you need')
    .max(1000, 'This answer is too long'),
  estimatedQuantities: optionalText(500, 'Estimated quantity'),
  supplyFrequency: z.enum(supplyFrequencies, { error: 'Please choose a supply frequency' }).optional().or(z.literal('')),
  deliveryLocation: optionalText(200, 'Delivery location'),
  message: optionalText(5000, 'Message'),
})

export const farmerPartnerSchema = z.object({
  partnerType: z.literal('farmer'),
  name: z.string().trim().min(2, 'Please enter your name').max(100, 'Name is too long'),
  phone,
  email: z.string().trim().email('Please enter a valid email address').optional().or(z.literal('')),
  location: z.string().trim().min(2, 'Please enter your district and sector').max(200, 'Location is too long'),
  details: optionalText(5000, 'Details'),
})

export const partnerSchema = z.discriminatedUnion('partnerType', [businessPartnerSchema, farmerPartnerSchema])

export const enquiryTypes = ['Product inquiry', 'Custom order', 'Business partnership', 'Farmer partnership', 'General inquiry'] as const

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name').max(100, 'Name is too long'),
  email: z.string().trim().email('Please enter a valid email address'),
  phone: z
    .string()
    .trim()
    .max(30, 'Phone number is too long')
    .regex(/^$|^[+\d][\d\s()-]*$/, 'Please use digits, spaces or + only')
    .optional(),
  enquiryType: z.enum(enquiryTypes).optional(),
  message: z.string().trim().min(10, 'Please write at least 10 characters').max(5000, 'Message is too long'),
})

/** Turn Zod issues into { fieldName: 'first error message' } for the form. */
export function fieldErrorsFrom(error: z.ZodError) {
  const out: Record<string, string> = {}
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? 'form')
    if (!out[key]) out[key] = issue.message
  }
  return out
}
