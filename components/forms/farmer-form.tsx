// /components/forms/farmer-form.tsx
'use client'

import { useState } from 'react'
import { useFormSubmit } from '@/hooks/use-form-submit'
import { Field, FormStatus, SubmitButton } from '@/components/forms/form-parts'

const empty = { name: '', phone: '', email: '', location: '', details: '' }

export function FarmerForm() {
  const [values, setValues] = useState(empty)
  const { state, submit, fieldErrors } = useFormSubmit('/api/partner')
  const busy = state.status === 'submitting'

  const set = (key: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [key]: e.target.value }))

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const ok = await submit({ partnerType: 'farmer', ...values })
    if (ok) setValues(empty)
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5" aria-label="Farmer partnership request">
      <div className="grid gap-5 md:grid-cols-2">
        <Field id="farmer-name" label="Full name" required error={fieldErrors.name}>
          {(p) => <input {...p} name="name" className="field-input" autoComplete="name" value={values.name} onChange={set('name')} disabled={busy} />}
        </Field>
        <Field id="farmer-phone" label="Phone number" required error={fieldErrors.phone}>
          {(p) => (
            <input {...p} name="phone" type="tel" className="field-input" autoComplete="tel" placeholder="+250 7XX XXX XXX" value={values.phone} onChange={set('phone')} disabled={busy} />
          )}
        </Field>
      </div>
      <Field id="farmer-location" label="Location" required error={fieldErrors.location} hint="District and sector, for example: Rwamagana, Karenge.">
        {(p) => <input {...p} name="location" className="field-input" value={values.location} onChange={set('location')} disabled={busy} />}
      </Field>
      <Field id="farmer-email" label="Email" error={fieldErrors.email}>
        {(p) => <input {...p} name="email" type="email" className="field-input" autoComplete="email" value={values.email} onChange={set('email')} disabled={busy} />}
      </Field>
      <Field id="farmer-details" label="About your farm" error={fieldErrors.details} hint="What you grow, farm size and how much you harvest.">
        {(p) => <textarea {...p} name="details" rows={4} className="field-input" value={values.details} onChange={set('details')} disabled={busy} />}
      </Field>
      <FormStatus state={state} successText="Thank you. Your request has been sent to the VegInn team, and we will call you soon." />
      <SubmitButton state={state} label="Send my request" />
    </form>
  )
}
