import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { escapeHtml, getEmailFrom, sanitizeHeader } from '@/lib/email'
import { getClientAddress, isRateLimited } from '@/lib/rate-limit'
import { contactSchema, fieldErrorsFrom } from '@/lib/form-schemas'

const FALLBACK = 'Please contact us directly at info@veginn.rw or on WhatsApp.'

export async function POST(request: NextRequest) {
  if (isRateLimited(`contact:${getClientAddress(request)}`)) {
    return NextResponse.json({ error: 'Too many requests. Please try again in a minute.' }, { status: 429 })
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }

  // 1. Validate first, so visitors always get clear field errors.
  const parsed = contactSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Please check the highlighted fields.', fieldErrors: fieldErrorsFrom(parsed.error) },
      { status: 400 }
    )
  }
  const data = parsed.data

  // 2. Email service must be configured.
  if (!process.env.RESEND_API_KEY || process.env.RESEND_API_KEY === 'placeholder') {
    console.error('[contact] RESEND_API_KEY is not set; message not delivered')
    return NextResponse.json({ error: `Our form is temporarily unavailable. ${FALLBACK}` }, { status: 503 })
  }

  const type = data.enquiryType ?? 'General enquiry'

  try {
    const resend = new Resend(process.env.RESEND_API_KEY)
    const { data: sent, error } = await resend.emails.send({
      from: getEmailFrom('VegInn Contact Form'),
      to: ['info@veginn.rw'],
      replyTo: data.email,
      subject: `${sanitizeHeader(type)}: message from ${sanitizeHeader(data.name)}`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto">
          <h2 style="color:#24583D">New website message: ${escapeHtml(type)}</h2>
          <div style="background:#F5F1E6;padding:16px 20px;border-radius:12px">
            <p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
            <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
            ${data.phone ? `<p><strong>Phone:</strong> ${escapeHtml(data.phone)}</p>` : ''}
          </div>
          <h3 style="color:#24583D">Message</h3>
          <p style="white-space:pre-wrap;background:#F5F1E6;padding:16px 20px;border-radius:12px">${escapeHtml(data.message)}</p>
          <p style="color:#5a6356;font-size:12px">Sent from veginn.rw on ${new Date().toLocaleString('en-GB', { timeZone: 'Africa/Kigali' })} (Kigali time)</p>
        </div>`,
    })

    if (error) {
      console.error('[contact] Resend error', error)
      return NextResponse.json({ error: `We could not send your message. ${FALLBACK}` }, { status: 502 })
    }
    return NextResponse.json({ success: true, id: sent?.id }, { status: 200 })
  } catch (error) {
    console.error('[contact] Unexpected error', error)
    return NextResponse.json({ error: `Something went wrong. ${FALLBACK}` }, { status: 500 })
  }
}
