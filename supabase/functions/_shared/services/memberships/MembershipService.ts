import type { SupabaseClient } from 'jsr:@supabase/supabase-js@2'

export type SubscriptionChange = {
  userId: string | null
  product: string | null
  subscriptionId: string | null
  /** When Stripe made the event, not when it arrived. */
  at: string
  /** Set when an active change may replace another active subscription: only one that hasn't changed since then. */
  startedAt: string
  fields: { status: string } & Record<string, unknown>
}

// Stripe can deliver events late and out of order. `updated_at` holds the event's own time, so an older
// event never overwrites a newer change, and each check is part of the update that depends on it.
export async function applySubscription(
  supabase: SupabaseClient,
  { userId, product, subscriptionId, at, startedAt, fields }: SubscriptionChange
): Promise<void> {
  const row = { ...fields, updated_at: at }
  const notNewer = `updated_at.is.null,updated_at.lte."${at}"`

  const updateSame = async () => {
    if (!subscriptionId) return false
    // Stripe never reopens a canceled subscription, so on a tie in the same second the cancel wins.
    const allowed =
      fields.status === 'canceled'
        ? notNewer
        : `updated_at.is.null,updated_at.lt."${at}",and(updated_at.eq."${at}",status.neq.canceled)`
    const { data, error } = await supabase
      .from('memberships')
      .update(row)
      .eq('stripe_subscription_id', subscriptionId)
      .or(allowed)
      .select('id')
    if (error) throw new Error(error.message)
    return data.length > 0
  }

  // An older event can still be the only one that knows when the paid period ends.
  const fillPeriodEnd = async () => {
    if (!subscriptionId || !fields.current_period_end) return
    const { error } = await supabase
      .from('memberships')
      .update({ current_period_end: fields.current_period_end })
      .eq('stripe_subscription_id', subscriptionId)
      .is('current_period_end', null)
    if (error) throw new Error(error.message)
  }

  // A row holding another active subscription is taken over only by an active one that began after the
  // row last changed, so news of an old subscription can't undo the one that replaced it.
  const takeOver = async () => {
    const other = supabase
      .from('memberships')
      .update({ current_period_end: null, ...row, stripe_subscription_id: subscriptionId })
      .eq('user_id', userId)
      .eq('product', product)
      .or(`stripe_subscription_id.is.null,stripe_subscription_id.neq.${subscriptionId}`)
    const { data, error } = await (
      fields.status === 'active'
        ? other.or(`updated_at.is.null,updated_at.lte."${startedAt}",status.neq.active`)
        : other.or(notNewer).or('stripe_subscription_id.is.null,status.neq.active')
    ).select('id')
    if (error) throw new Error(error.message)
    return data.length > 0
  }

  const insert = async () => {
    const { data, error } = await supabase
      .from('memberships')
      .upsert(
        { ...row, user_id: userId, product, stripe_subscription_id: subscriptionId },
        { onConflict: 'user_id,product', ignoreDuplicates: true }
      )
      .select('id')
    if (error) throw new Error(error.message)
    return data.length > 0
  }

  if (await updateSame()) return
  await fillPeriodEnd()
  if (!userId || !product) return
  if (await takeOver()) return
  if (await insert()) return
  // The row was there after all: another event may have added it a moment ago, so try it once more.
  if (await updateSame()) return
  await fillPeriodEnd()
  await takeOver()
}
