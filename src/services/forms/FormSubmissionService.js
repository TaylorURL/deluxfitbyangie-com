// While FORM_ENDPOINT is null, nothing leaves the browser: every submission reports success and is
// dropped. `deluxfit-intake` can't be the endpoint, because it takes FormData with a file, not JSON.

/** Set to an endpoint URL (or a Supabase function URL) to start delivering submissions. */
const FORM_ENDPOINT = null

const ARTIFICIAL_LATENCY_MS = 650

export async function submitForm(formKey, payload) {
  const body = {
    formKey,
    submittedAt: new Date().toISOString(),
    payload,
  }

  if (!FORM_ENDPOINT) {
    if (typeof console !== 'undefined') {
      console.info(`[deluxfit] ${formKey} submission (no endpoint configured)`, body)
    }
    await new Promise(resolve => setTimeout(resolve, ARTIFICIAL_LATENCY_MS))
    return { ok: true, simulated: true }
  }

  const response = await fetch(FORM_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })

  if (!response.ok) {
    throw new Error(`Submission failed (${response.status})`)
  }

  return response.json().catch(() => ({ ok: true }))
}
