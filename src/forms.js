import { FORMS } from './site'

// Posts a form to Web3Forms. Throws if the request fails, so callers can show an
// error instead of silently doing nothing.
export async function submitForm(data) {
  const { _subject, ...fields } = data
  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: FORMS.accessKey,
      subject: _subject,
      from_name: 'The Nestery Website',
      replyto: fields.email,
      ...fields,
    }),
  })
  const body = await res.json().catch(() => ({}))
  if (!res.ok || body.success !== true) {
    throw new Error(`Form submission failed (${res.status}): ${body.message || ''}`)
  }
}
