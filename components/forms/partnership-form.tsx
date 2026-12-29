// /components/forms/partnership-form.tsx
'use client'

import { useState } from 'react'
import { businessCategories, supplyFrequencies } from '@/lib/form-schemas'
import { useFormSubmit } from '@/hooks/use-form-submit'
import { Field, FormStatus, SubmitButton } from '@/components/forms/form-parts'

const empty = {
  businessName: '',
  contactPerson: '',
  email: '',
  phone: '',
  businessCategory: '',
  productsRequired: '',
  estimatedQuantities: '',
  supplyFrequency: '',
  deliveryLocation: '',
  message: '',
}

export function PartnershipForm() {
  const [values, setValues] = useState(empty)
  const { state, submit, fieldErrors } = useFormSubmit('/api/partner')
  const busy = state.status === 'submitting'

  const set = (key: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setValues((v) => ({ ...v, [key]: e.target.value }))

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const ok = await submit({ partnerType: 'business', ...values })
    if (ok) setValues(empty)
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5" aria-label="Business partnership enquiry">
      <div className="grid gap-5 md:grid-cols-2">
        <Field id="businessName" label="Business name" required error={fieldErrors.businessName}>
          {(p) => <input {...p} className="field-input" autoComplete="organization" value={values.businessName} onChange={set('businessName')} disabled={busy} />}
        </Field>
        <Field id="contactPerson" label="Contact person" required error={fieldErrors.contactPerson}>
          {(p) => <input {...p} className="field-input" autoComplete="name" value={values.contactPerson} onChange={set('contactPerson')} disabled={busy} />}
        </Field>
        <Field id="email" label="Email" required error={fieldErrors.email}>
          {(p) => <input {...p} type="email" className="field-input" autoComplete="email" value={values.email} onChange={set('email')} disabled={busy} />}
        </Field>
        <Field id="phone" label="Telephone number" required error={fieldErrors.phone}>
          {(p) => (
            <input {...p} type="tel" className="field-input" autoComplete="tel" placeholder="+250 7XX XXX XXX" value={values.phone} onChange={set('phone')} disabled={busy} />
          )}
        </Field>
      </div>

      <Field id="businessCategory" label="Business category" required error={fieldErrors.businessCategory}>
        {(p) => (
          <select {...p} className="field-input" value={values.businessCategory} onChange={set('businessCategory')} disabled={busy}>
            <option value="">Choose a category</option>
            {businessCategories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        )}
      </Field>

      <Field
        id="productsRequired"
        label="Products required"
        required
        error={fieldErrors.productsRequired}
        hint="For example: fresh carrots, a chopped stir-fry mix for our kitchen, or bulk prepared vegetables."
      >
        {(p) => <textarea {...p} rows={3} className="field-input" value={values.productsRequired} onChange={set('productsRequired')} disabled={busy} />}
      </Field>

      <div className="grid gap-5 md:grid-cols-2">
        <Field id="estimatedQuantities" label="Estimated quantity" error={fieldErrors.estimatedQuantities} hint="For example: 50 kg per week.">
          {(p) => <input {...p} className="field-input" value={values.estimatedQuantities} onChange={set('estimatedQuantities')} disabled={busy} />}
        </Field>
        <Field id="supplyFrequency" label="Supply frequency" error={fieldErrors.supplyFrequency}>
          {(p) => (
            <select {...p} className="field-input" value={values.supplyFrequency} onChange={set('supplyFrequency')} disabled={busy}>
              <option value="">Choose a frequency</option>
              {supplyFrequencies.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          )}
        </Field>
      </div>

      <Field id="deliveryLocation" label="Delivery location" error={fieldErrors.deliveryLocation}>
        {(p) => <input {...p} className="field-input" value={values.deliveryLocation} onChange={set('deliveryLocation')} disabled={busy} />}
      </Field>

      <Field id="message" label="Additional information" error={fieldErrors.message}>
        {(p) => <textarea {...p} rows={4} className="field-input" value={values.message} onChange={set('message')} disabled={busy} />}
      </Field>

      <FormStatus
        state={state}
        successText="Thank you. Your partnership enquiry has been sent to the VegInn team, and we will contact you soon."
      />
      <SubmitButton state={state} label="Request a Partnership" />
      <p className="text-center text-xs text-muted-foreground">
        Fields marked * are required. We use your details only to reply to your enquiry.
      </p>
    </form>
  )
}
