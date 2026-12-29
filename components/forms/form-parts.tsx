// /components/forms/form-parts.tsx
'use client'

import { CheckCircle2, AlertCircle, Loader2 } from 'lucide-react'
import type { SubmitState } from '@/hooks/use-form-submit'
import { site, whatsappLink } from '@/lib/site'

interface FieldProps {
  id: string
  label: string
  required?: boolean
  error?: string
  hint?: string
  children: (props: {
    id: string
    name: string
    'aria-invalid': boolean
    'aria-describedby'?: string
    required?: boolean
  }) => React.ReactNode
}

/** A labelled form field whose error message is announced to screen readers. */
export function Field({ id, label, required, error, hint, children }: FieldProps) {
  const describedBy = [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean).join(' ') || undefined
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
        {required ? (
          <span className="text-destructive" aria-hidden="true"> *</span>
        ) : (
          <span className="font-normal text-muted-foreground"> (optional)</span>
        )}
      </label>
      {children({ id, name: id, 'aria-invalid': Boolean(error), 'aria-describedby': describedBy, required })}
      {hint && (
        <p id={`${id}-hint`} className="mt-1 text-sm text-muted-foreground">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="field-error">
          {error}
        </p>
      )}
    </div>
  )
}

export function SubmitButton({ state, label }: { state: SubmitState; label: string }) {
  const busy = state.status === 'submitting'
  return (
    <button type="submit" className="btn-primary w-full py-3 text-base" disabled={busy} aria-disabled={busy}>
      {busy ? (
        <>
          <Loader2 size={18} className="animate-spin" aria-hidden="true" /> Sending…
        </>
      ) : (
        label
      )}
    </button>
  )
}

export function FormStatus({ state, successText }: { state: SubmitState; successText: string }) {
  if (state.status === 'success') {
    return (
      <div role="status" className="flex gap-3 rounded-2xl border border-forest/30 bg-sage-light p-4 text-sm text-charcoal">
        <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-forest" aria-hidden="true" />
        <p>{successText}</p>
      </div>
    )
  }
  if (state.status === 'error') {
    return (
      <div role="alert" className="flex gap-3 rounded-2xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-charcoal">
        <AlertCircle size={20} className="mt-0.5 shrink-0 text-destructive" aria-hidden="true" />
        <div>
          <p>{state.message}</p>
          <p className="mt-2">
            <a
              href={whatsappLink('Hello VegInn, I tried to send a message from your website.')}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-forest underline"
            >
              WhatsApp us
            </a>{' '}
            or email{' '}
            <a href={`mailto:${site.email}`} className="font-semibold text-forest underline">
              {site.email}
            </a>
          </p>
        </div>
      </div>
    )
  }
  return null
}
