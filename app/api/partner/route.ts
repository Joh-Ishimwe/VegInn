import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { z } from 'zod'
import { escapeHtml, getEmailFrom, sanitizeHeader } from '@/lib/email'
import { getClientAddress, isRateLimited } from '@/lib/rate-limit'
import { partnerSchema, fieldErrorsFrom } from '@/lib/form-schemas'

const FALLBACK = 'Please contact us directly at info@veginn.rw or on WhatsApp.'

function row(label: string, value: string | undefined) {
  return `<tr><td style="padding:8px 12px;font-weight:bold;color:#24583D;vertical-align:top;white-space:nowrap">${label}</td><td style="padding:8px 12px;color:#333B32;white-space:pre-wrap">${escapeHtml(value || 'Not provided')}</td></tr>`
}

export async function POST(request: NextRequest) {
  if (isRateLimited(`partner:${getClientAddress(request)}`)) {
    return NextResponse.json({ error: 'Too many requests. Please try again in a minute.' }, { status: 429 })
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }

  // 1. Validate first, so visitors always get clear field errors.
  const parsed = partnerSchema.safeParse(body)
  if (!parsed.success) {
    const fieldErrors = fieldErrorsFrom(parsed.error)
    return NextResponse.json(
      { error: 'Please check the highlighted fields.', fieldErrors },
      { status: 400 }
    )
  }
  const data = parsed.data

  // 2. Then check the email service is configured (permanent problem: no retry).
  if (!process.env.RESEND_API_KEY || process.env.RESEND_API_KEY === 'placeholder') {
    console.error('[partner] RESEND_API_KEY is not set; submission not delivered')
    return NextResponse.json({ error: `Our form is temporarily unavailable. ${FALLBACK}` }, { status: 503 })
  }

  const isBusiness = data.partnerType === 'business'
  const who = isBusiness ? data.businessName : data.name
  const subject = isBusiness
    ? `Business partnership enquiry: ${sanitizeHeader(data.businessName)} (${sanitizeHeader(data.businessCategory)})`
    : `Farmer partnership request: ${sanitizeHeader(data.name)}`

  const rows = isBusiness
    ? [
        row('Business name', data.businessName),
        row('Contact person', data.contactPerson),
        row('Email', data.email),
        row('Phone', data.phone),
        row('Business category', data.businessCategory),
        row('Products or services', data.productsRequired),
        row('Estimated quantity', data.estimatedQuantities),
        row('Supply frequency', data.supplyFrequency),
        row('Delivery location', data.deliveryLocation),
        row('Message', data.message),
      ]
    : [
        row('Name', data.name),
        row('Phone', data.phone),
        row('Email', data.email),
        row('Location', data.location),
        row('About the farm', data.details),
      ]

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto">
      <div style="background:#24583D;color:#fff;padding:20px 24px;border-radius:12px 12px 0 0">
        <h1 style="margin:0;font-size:20px">${isBusiness ? 'New business partnership enquiry' : 'New farmer partnership request'}</h1>
      </div>
      <table style="width:100%;border-collapse:collapse;background:#F5F1E6;border-radius:0 0 12px 12px">${rows.join('')}</table>
      <p style="color:#5a6356;font-size:12px">Submitted ${new Date().toLocaleString('en-GB', { timeZone: 'Africa/Kigali' })} (Kigali time) via veginn.rw</p>
    </div>`

  try {
    const resend = new Resend(process.env.RESEND_API_KEY)
    const { error } = await resend.emails.send({
      from: getEmailFrom('VegInn Partnerships'),
      to: 'info@veginn.rw',
      replyTo: data.email || undefined,
      subject,
      html,
    })
    if (error) {
      console.error('[partner] Resend error', { who, error })
      return NextResponse.json({ error: `We could not send your request. ${FALLBACK}` }, { status: 502 })
    }
    return NextResponse.json({ message: 'Request received' }, { status: 200 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.issues[0].message }, { status: 400 })
    }
    console.error('[partner] Unexpected error', { who, error })
    return NextResponse.json({ error: `Something went wrong. ${FALLBACK}` }, { status: 500 })
  }
}
