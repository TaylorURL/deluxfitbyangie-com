import { supabase } from '@/services/supabase/SupabaseService'

// A request that never reached the server, so nothing was written. Replaces the SDK's
// "Failed to send a request to the Edge Function", which means nothing to the user.
export class ConnectionLostError extends Error {
  constructor() {
    super('The connection dropped before this finished sending. Nothing was saved — try again.')
    this.name = 'ConnectionLostError'
  }
}

/** True when a request never reached the server, so repeating it is safe. */
export function isConnectionLost(error) {
  return error instanceof ConnectionLostError
}

// Returns the function's data, or throws its error message (`fallbackMessage` when it sends none).
export async function invokeOk(name, body, fallbackMessage = `${name} failed`) {
  const { data, error } = await supabase.functions.invoke(name, { body })
  if (error) {
    if (error.name === 'FunctionsFetchError') throw new ConnectionLostError()
    // Surface the function's JSON error body when present.
    try {
      const parsed = await error.context?.json?.()
      if (parsed?.error) throw new Error(parsed.error)
    } catch (inner) {
      if (inner instanceof Error && inner.message) throw inner
    }
    throw new Error(error.message || fallbackMessage)
  }
  if (data?.ok === false) throw new Error(data.error || fallbackMessage)
  return data
}

// The `signed-url` function checks the caller before signing. Returns null on any failure,
// so callers can show the page without the file.
export async function resolveSignedUrl(bucket, path) {
  if (!path) return null
  try {
    const { data, error } = await supabase.functions.invoke('signed-url', {
      body: { bucket, path },
    })
    if (error || data?.ok === false) return null
    return data?.url ?? null
  } catch {
    return null
  }
}
