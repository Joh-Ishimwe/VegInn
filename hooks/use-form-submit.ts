// /hooks/use-form-submit.ts
'use client'

import { useState } from 'react'

const TIMEOUT_MS = 15_000

export type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'success' }
  | { status: 'error'; message: string; fieldErrors: Record<string, string> }

/**
 * Sends a form to one of our API routes.
 *
 * - Every request has a timeout (15 s) so a weak connection never leaves the
 *   button spinning forever.
 * - We deliberately do NOT retry automatically: a form POST that timed out
 *   may still have arrived, and retrying could send VegInn the same request
 *   twice. Instead the visitor sees a clear message and a WhatsApp/email
 *   fallback, and can press the button again.
 */
export function useFormSubmit(endpoint: string) {
  const [state, setState] = useState<SubmitState>({ status: 'idle' })

  async function submit(payload: unknown) {
    setState({ status: 'submitting' })
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal,
      })
      const data = (await res.json().catch(() => ({}))) as {
        error?: string
        fieldErrors?: Record<string, string>
      }
      if (res.ok) {
        setState({ status: 'success' })
        return true
      }
      setState({
        status: 'error',
        message: data.error || 'Something went wrong. Please try again.',
        fieldErrors: data.fieldErrors || {},
      })
      return false
    } catch (err) {
      const timedOut = err instanceof DOMException && err.name === 'AbortError'
      setState({
        status: 'error',
        message: timedOut
          ? 'This is taking too long, possibly because of a slow connection. Please try again, or reach us on WhatsApp.'
          : 'We could not reach our server. Please check your connection and try again, or reach us on WhatsApp.',
        fieldErrors: {},
      })
      return false
    } finally {
      clearTimeout(timer)
    }
  }

  const fieldErrors = state.status === 'error' ? state.fieldErrors : {}
  return { state, submit, fieldErrors, reset: () => setState({ status: 'idle' }) }
}
