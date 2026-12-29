// /components/forms/custom-order-form.tsx
'use client'

import { useState } from 'react'
import { customOrderMessage, whatsappLink } from '@/lib/site'
import { Field } from '@/components/forms/form-parts'
import { WhatsAppIcon } from '@/components/whatsapp-float'

export const cuttingStyles = ['Diced', 'Sliced', 'Sticks', 'Florets', 'Chopped', 'Whole', 'Other (tell us below)']

const empty = { vegetables: '', quantityKg: '', cutting: '', notes: '', name: '' }

export function CustomOrderForm() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState<Partial<Record<keyof typeof empty, string>>>({})

  const set = (key: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setValues((v) => ({ ...v, [key]: e.target.value }))

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const next: typeof errors = {}
    if (!values.vegetables.trim()) next.vegetables = 'Tell us which vegetables you need.'
    const qty = Number(values.quantityKg)
    if (!values.quantityKg || !Number.isFinite(qty) || qty <= 0) next.quantityKg = 'Enter the quantity in kilograms.'
    if (!values.cutting) next.cutting = 'Choose a cutting style.'
    setErrors(next)
    if (Object.keys(next).length) return
    window.open(whatsappLink(customOrderMessage(values)), '_blank', 'noopener,noreferrer')
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5" aria-label="Custom order request">
      <Field id="vegetables" label="Vegetable type" required error={errors.vegetables} hint="Single or mixed, for example carrots and green beans.">
        {(p) => <input {...p} className="field-input" value={values.vegetables} onChange={set('vegetables')} />}
      </Field>
      <div className="grid gap-5 md:grid-cols-2">
        <Field id="quantityKg" label="Quantity (kg)" required error={errors.quantityKg}>
          {(p) => <input {...p} type="number" min="1" step="any" inputMode="decimal" className="field-input" value={values.quantityKg} onChange={set('quantityKg')} />}
        </Field>
        <Field id="cutting" label="Cutting style" required error={errors.cutting}>
          {(p) => (
            <select {...p} className="field-input" value={values.cutting} onChange={set('cutting')}>
              <option value="">Choose a style</option>
              {cuttingStyles.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          )}
        </Field>
      </div>
      <Field id="notes" label="Additional requirements">
        {(p) => <textarea {...p} rows={4} className="field-input" value={values.notes} onChange={set('notes')} />}
      </Field>
      <Field id="name" label="Your name">
        {(p) => <input {...p} className="field-input" autoComplete="name" value={values.name} onChange={set('name')} />}
      </Field>
      <button type="submit" className="btn-whatsapp w-full py-3 text-base">
        <WhatsAppIcon size={18} /> Send request on WhatsApp
      </button>
    </form>
  )
}
