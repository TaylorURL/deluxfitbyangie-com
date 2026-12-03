import { supabase } from '@/services/supabase/SupabaseService'

// Resolves to status 'redirecting', or 'unconfigured' when Stripe isn't set up, so the app says so
// instead of faking a charge. Throws on any other failure.
export async function startCheckout(product, { quantity, bookingId } = {}) {
  const origin = typeof window !== 'undefined' ? window.location.origin : ''
  const { data, error } = await supabase.functions.invoke('create-checkout', {
    body: {
      product,
      quantity,
      bookingId,
      successUrl: `${origin}/portal?checkout=success`,
      cancelUrl: `${origin}/portal?checkout=cancelled`,
    },
  })

  if (error) throw new Error(error.message || 'Checkout is unavailable right now.')

  if (data?.configured === false) {
    return { status: 'unconfigured', message: data.message || 'Payments are not configured yet.' }
  }
  if (data?.url) {
    window.location.href = data.url
    return { status: 'redirecting' }
  }
  throw new Error(data?.error || 'Checkout did not return a payment link.')
}
