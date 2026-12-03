/*
 * The questions the coach is asked before a delete or other destructive change.
 * Some are asked from two pages, so each is defined once. Each returns what
 * `confirm()` takes: `await confirm(deleteProgramPrompt(plan))`.
 */

/** Deleting a training program, with every week inside it. */
export function deleteProgramPrompt(plan) {
  return {
    title: 'Delete This Program?',
    body: `“${plan.title}” and every week inside it will be removed from the client's portal. This cannot be undone.`,
    confirmLabel: 'Delete Program',
  }
}

/** Deleting a nutrition plan, with its macros, meals and notes. */
export function deleteNutritionPlanPrompt(plan) {
  return {
    title: 'Delete This Nutrition Plan?',
    body: `“${plan.title || 'This plan'}” will be removed from the client's portal, along with its macros, meals and notes. This cannot be undone.`,
    confirmLabel: 'Delete Plan',
  }
}

/** Deleting a library item, which reaches every client it is assigned to. */
export function deleteLibraryItemPrompt(item) {
  return {
    title: 'Delete This Item?',
    body: `“${item.title}” will be removed from the library for everyone it is assigned to. This cannot be undone.`,
    confirmLabel: 'Delete Item',
  }
}

/** Removing a membership, which does not reach the subscription in Stripe. */
/** Switching a promo code off, which stops it at checkout for good. */
export function turnOffPromoCodePrompt(code) {
  return {
    title: 'Turn Off This Code?',
    body: `${code.code} stops working at checkout straight away. Anyone who already subscribed with it keeps their discount, and you can make the same code again later.`,
    confirmLabel: 'Turn Off Code',
  }
}

export function removeMembershipPrompt(clientName, productLabel) {
  return {
    title: 'Remove This Membership?',
    body: `${clientName} loses access to everything the ${productLabel.toLowerCase()} unlocks. Stripe is not touched: cancel the subscription there as well, or it keeps billing.`,
    confirmLabel: 'Remove Membership',
  }
}
