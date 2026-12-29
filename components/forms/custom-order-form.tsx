// /components/forms/custom-order-form.tsx
'use client'

import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { customOrderMessage, whatsappLink } from '@/lib/site'
import { Field } from '@/components/forms/form-parts'
import { WhatsAppIcon } from '@/components/whatsapp-float'

const allCuts = ['Diced', 'Sliced', 'Chopped', 'Julienned', 'Florets', 'Whole / uncut', 'Other'] as const

// Cutting styles that make sense for each vegetable. "Other" vegetables get every style.
const vegetableCuts: Record<string, readonly string[]> = {
  Carrots: ['Diced', 'Sliced', 'Chopped', 'Julienned', 'Whole / uncut', 'Other'],
  'Green beans': ['Chopped', 'Whole / uncut', 'Other'],
  'Green peas': ['Whole / uncut'],
  Broccoli: ['Florets', 'Chopped', 'Other'],
  'Bell peppers': ['Diced', 'Sliced', 'Chopped', 'Julienned', 'Other'],
  Other: allCuts,
}
const vegetableOptions = Object.keys(vegetableCuts)

interface Row {
  key: number
  vegetable: string
  otherName: string
  quantityKg: string
  cutting: string
}
interface RowErrors {
  vegetable?: string
  quantityKg?: string
  cutting?: string
}

const newRow = (key: number): Row => ({ key, vegetable: '', otherName: '', quantityKg: '', cutting: '' })
const MAX_ROWS = 8

export function CustomOrderForm() {
  const [rows, setRows] = useState<Row[]>([newRow(1)])
  const [nextKey, setNextKey] = useState(2)
  const [extra, setExtra] = useState({ deliveryDate: '', deliveryArea: '', name: '', notes: '' })
  const [rowErrors, setRowErrors] = useState<Record<number, RowErrors>>({})
  const [nameError, setNameError] = useState('')
  const [dateError, setDateError] = useState('')

  const updateRow = (key: number, patch: Partial<Row>) =>
    setRows((rs) => rs.map((r) => (r.key === key ? { ...r, ...patch } : r)))

  function chooseVegetable(row: Row, vegetable: string) {
    const allowed = vegetableCuts[vegetable] ?? allCuts
    // Pre-select the only possible style; otherwise clear a style that no longer applies.
    const cutting = allowed.length === 1 ? allowed[0] : allowed.includes(row.cutting) ? row.cutting : ''
    updateRow(row.key, { vegetable, cutting })
  }

  function addRow() {
    setRows((rs) => [...rs, newRow(nextKey)])
    setNextKey((k) => k + 1)
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const errs: Record<number, RowErrors> = {}
    for (const r of rows) {
      const e1: RowErrors = {}
      if (!r.vegetable) e1.vegetable = 'Choose a vegetable.'
      else if (r.vegetable === 'Other' && !r.otherName.trim()) e1.vegetable = 'Tell us which vegetable you need.'
      const qty = Number(r.quantityKg)
      if (!r.quantityKg || !Number.isFinite(qty) || qty <= 0) e1.quantityKg = 'Enter the quantity in kilograms.'
      else if (qty > 10000) e1.quantityKg = 'For quantities above 10,000 kg, please contact us directly.'
      if (!r.cutting) e1.cutting = 'Choose a cutting style.'
      if (Object.keys(e1).length) errs[r.key] = e1
    }
    const missingName = !extra.name.trim()
    setRowErrors(errs)
    setNameError(missingName ? 'Please enter your name.' : '')
    const today = new Date().toISOString().slice(0, 10)
    const pastDate = Boolean(extra.deliveryDate) && extra.deliveryDate < today
    setDateError(pastDate ? 'Please choose today or a later date.' : '')
    if (Object.keys(errs).length || missingName || pastDate) return

    const items = rows.map((r) => ({
      vegetable: r.vegetable === 'Other' ? r.otherName.trim() : r.vegetable,
      quantityKg: r.quantityKg,
      cutting: r.cutting,
    }))
    window.open(whatsappLink(customOrderMessage({ ...extra, items })), '_blank', 'noopener,noreferrer')
  }

  const setExtraField = (key: keyof typeof extra) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setExtra((v) => ({ ...v, [key]: e.target.value }))

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5" aria-label="Custom order request">
      {rows.map((r, i) => {
        const err = rowErrors[r.key] ?? {}
        const allowed = vegetableCuts[r.vegetable] ?? allCuts
        return (
          <fieldset key={r.key} className="grid gap-4 rounded-xl border border-border bg-cream/50 p-4">
            <legend className="px-1 text-sm font-semibold text-forest">Vegetable {i + 1}</legend>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id={`veg-${r.key}`} label="Vegetable type" required error={err.vegetable}>
                {(p) => (
                  <select {...p} className="field-input" value={r.vegetable} onChange={(e) => chooseVegetable(r, e.target.value)}>
                    <option value="">Choose a vegetable</option>
                    {vegetableOptions.map((v) => (
                      <option key={v} value={v}>
                        {v}
                      </option>
                    ))}
                  </select>
                )}
              </Field>
              {r.vegetable === 'Other' && (
                <Field id={`other-${r.key}`} label="Which vegetable?" required>
                  {(p) => <input {...p} className="field-input" value={r.otherName} onChange={(e) => updateRow(r.key, { otherName: e.target.value })} />}
                </Field>
              )}
              <Field id={`qty-${r.key}`} label="Quantity (kg)" required error={err.quantityKg}>
                {(p) => (
                  <input
                    {...p}
                    type="number"
                    min="0.5"
                    max="10000"
                    step="any"
                    inputMode="decimal"
                    className="field-input"
                    value={r.quantityKg}
                    onChange={(e) => updateRow(r.key, { quantityKg: e.target.value })}
                  />
                )}
              </Field>
              <Field id={`cut-${r.key}`} label="Cutting style" required error={err.cutting}>
                {(p) => (
                  <select {...p} className="field-input" value={r.cutting} onChange={(e) => updateRow(r.key, { cutting: e.target.value })}>
                    <option value="">Choose a style</option>
                    {allowed.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                )}
              </Field>
            </div>
            {rows.length > 1 && (
              <button
                type="button"
                onClick={() => setRows((rs) => rs.filter((x) => x.key !== r.key))}
                className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-destructive"
              >
                <Trash2 size={15} aria-hidden="true" /> Remove vegetable {i + 1}
              </button>
            )}
          </fieldset>
        )
      })}

      {rows.length < MAX_ROWS && (
        <button type="button" onClick={addRow} className="btn-outline w-fit px-5">
          <Plus size={16} aria-hidden="true" /> Add Another Vegetable
        </button>
      )}

      <OrderSummary rows={rows} />

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="deliveryDate" label="Preferred delivery date" error={dateError}>
          {(p) => <input {...p} type="date" className="field-input" value={extra.deliveryDate} onChange={setExtraField('deliveryDate')} />}
        </Field>
        <Field id="deliveryArea" label="Delivery area">
          {(p) => <input {...p} className="field-input" placeholder="e.g. Kimironko, Kigali" value={extra.deliveryArea} onChange={setExtraField('deliveryArea')} />}
        </Field>
      </div>
      <Field id="name" label="Your name" required error={nameError}>
        {(p) => <input {...p} className="field-input" autoComplete="name" value={extra.name} onChange={setExtraField('name')} />}
      </Field>
      <Field id="notes" label="Additional requirements">
        {(p) => <textarea {...p} rows={3} className="field-input" value={extra.notes} onChange={setExtraField('notes')} />}
      </Field>

      <button type="submit" className="btn-whatsapp w-full py-3 text-base">
        <WhatsAppIcon size={18} /> Request My Order on WhatsApp
      </button>
      <p className="text-sm text-muted-foreground">
        Your request will open in WhatsApp. We will confirm availability, pricing and delivery arrangements before
        finalizing your order.
      </p>
    </form>
  )
}

function OrderSummary({ rows }: { rows: Row[] }) {
  const filled = rows.filter((r) => r.vegetable && Number(r.quantityKg) > 0)
  const total = filled.reduce((sum, r) => sum + Number(r.quantityKg), 0)
  return (
    <section aria-labelledby="order-summary" aria-live="polite" className="rounded-xl border border-forest/30 bg-cream p-4">
      <h3 id="order-summary" className="font-semibold text-forest">
        Order summary
      </h3>
      {filled.length === 0 ? (
        <p className="mt-2 text-sm text-muted-foreground">Your selected vegetables will appear here.</p>
      ) : (
        <>
          <ul className="mt-2 grid gap-1 text-sm">
            {filled.map((r) => (
              <li key={r.key} className="flex justify-between gap-3">
                <span>
                  {r.vegetable === 'Other' ? r.otherName.trim() || 'Other vegetable' : r.vegetable}
                  {r.cutting ? <span className="text-muted-foreground"> ({r.cutting.toLowerCase()})</span> : null}
                </span>
                <span className="font-medium">{r.quantityKg} kg</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 flex justify-between border-t border-forest/20 pt-2 text-sm font-semibold">
            <span>Total quantity</span>
            <span>{Number.isInteger(total) ? total : total.toFixed(1)} kg</span>
          </p>
        </>
      )}
    </section>
  )
}
