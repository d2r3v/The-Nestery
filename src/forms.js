// Posts a form to FormSubmit. Throws if the request fails, so callers can show an
// error instead of silently doing nothing.
export async function submitForm(endpoint, data) {
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ _template: 'table', ...data }),
  })
  const body = await res.json().catch(() => ({}))
  if (!res.ok || String(body.success) !== 'true') {
    throw new Error(`Form submission failed (${res.status})`)
  }
}
