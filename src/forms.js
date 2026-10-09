import { isFormConfigured } from './site'

// Posts a form to Formspree. Throws if the endpoint isn't set up or the request fails,
// so callers can show an error instead of silently doing nothing.
export async function submitForm(endpoint, data) {
  if (!isFormConfigured(endpoint)) throw new Error('Form endpoint not configured')
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error(`Form submission failed (${res.status})`)
}
