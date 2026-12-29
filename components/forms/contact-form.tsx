// /components/forms/contact-form.tsx
'use client'

import { useState } from 'react'
import { enquiryTypes } from '@/lib/form-schemas'
import { useFormSubmit } from '@/hooks/use-form-submit'
import { Field, FormStatus, SubmitButton } from '@/components/forms/form-parts'

const empty = { name: '', email: '', phone: '', enquiryType: '', message: '' }

export function ContactForm() {
  const [values, setValues] = useState(empty)
  const { state, submit, fieldErrors } = useFormSubmit('/api/contact')
  const busy = state.status === 'submitting'

  const set = (key: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setValues((v) => ({ ...v, [key]: e.target.value }))

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const { enquiryType, ...rest } = values
    const ok = await submit(enquiryType ? { ...rest, enquiryType } : rest)
    if (ok) setValues(empty)
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5" aria-label="Customer enquiry">
      <div className="grid gap-5 md:grid-cols-2">
        <Field id="name" label="Full name" required error={fieldErrors.name}>
          {(p) => <input {...p} className="field-input" autoComplete="name" value={values.name} onChange={set('name')} disabled={busy} />}
        </Field>
        <Field id="email" label="Email address" required error={fieldErrors.email}>
          {(p) => <input {...p} type="email" className="field-input" autoComplete="email" value={values.email} onChange={set('email')} disabled={busy} />}
        </Field>
        <Field id="phone" label="Phone number" error={fieldErrors.phone}>
          {(p) => <input {...p} type="tel" className="field-input" autoComplete="tel" value={values.phone} onChange={set('phone')} disabled={busy} />}
        </Field>
        <Field id="enquiryType" label="Subject" error={fieldErrors.enquiryType}>
          {(p) => (
            <select {...p} className="field-input" value={values.enquiryType} onChange={set('enquiryType')} disabled={busy}>
              <option value="">Choose a subject</option>
              {enquiryTypes.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          )}
        </Field>
      </div>
      <Field id="message" label="Your message" required error={fieldErrors.message}>
        {(p) => <textarea {...p} rows={5} className="field-input" value={values.message} onChange={set('message')} disabled={busy} />}
      </Field>
      <FormStatus state={state} successText="Thank you for your message. The VegInn team will get back to you soon." />
      <SubmitButton state={state} label="Send Message" />
    </form>
  )
}
