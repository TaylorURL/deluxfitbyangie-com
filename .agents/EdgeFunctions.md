# Edge functions

`supabase/functions/` holds the Deno backend. Every privileged write runs here: bookings, messages, checkout, media, and coach content.

## Rules

- Each folder name is the function's live URL. Stripe's dashboard holds the `stripe-webhook` URL, so never rename a function folder.
- Each function is a `Deno.serve` handler that:
  1. answers the `OPTIONS` CORS preflight,
  2. creates a service-role client (this bypasses RLS),
  3. gets the caller from the `Authorization: Bearer <jwt>` header when auth is needed.
- Shared code lives in `_shared/`:
  - `utils/responses/CORSUtility.ts`: the CORS headers and the `json()` helper.
  - `services/auth/AuthService.ts`: `serviceClient`, `requireUser` and `requireStaff`.
  - `services/conversations/ConversationService.ts`: opens a client's one conversation.
  - `services/memberships/MembershipService.ts`: applies a Stripe subscription change to `memberships`. `updated_at` there is the time of the event or the hand edit, and an older event never overwrites a newer change.
  - `services/rows/RowConflictService.ts`: updates a row only while it is as the editor loaded it. A row that already equals the save counts as saved.
  - `utils/collections/DifferenceUtility.ts`: what to add and remove to turn one list into another. `EqualityUtility.ts` beside it compares rows.
- Editors send the row they loaded as `previous`. The `upsert-*` functions answer 409 when the stored row is newer.
- Every coach or admin function checks for staff on the server before any write. It uses `requireStaff`, or, in `invite-user`, the same check written out by hand.
- Functions import `createClient` from `jsr:@supabase/supabase-js@2`. Deno resolves JSR and npm imports itself, so there is no `package.json` here.
- A missing Stripe or Resend secret is not an error. Checkout returns `{ configured:false }` instead of pretending to charge, `stripe-webhook` does the same, and the booking email is skipped.
- Type-check with `deno check --node-modules-dir=none supabase/functions/*/index.ts`. The flag stops Deno looking in the repo's `node_modules`.

## Deploy and run

A merge to `main` deploys each function that changed. `supabase/config.toml` holds each one's `verify_jwt`, and a new function needs its entry there. Stripe calls `stripe-webhook` without a token, so JWT checking is off for it.

```bash
supabase functions serve --env-file supabase/functions/.env.local
```

## Secrets

`SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are injected automatically. Set the rest with `supabase secrets set KEY=value`.

| Secret                                                     | Read by                                                                                                                                                                                                |
| :--------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `RESEND_API_KEY` (optional)                                | create-booking                                                                                                                                                                                         |
| `STRIPE_SECRET_KEY`                                        | create-checkout, promo-codes                                                                                                                                                                           |
| `STRIPE_WEBHOOK_SECRET`                                    | stripe-webhook                                                                                                                                                                                         |
| `STRIPE_PRICE_MEMBERSHIP`, `STRIPE_PRICE_COACHING`         | create-checkout, promo-codes, stripe-webhook                                                                                                                                                           |
| `STRIPE_PRICE_SINGLE_SESSION`, `STRIPE_PRICE_LIVE_PROGRAM` | create-checkout                                                                                                                                                                                        |
| `ALLOWED_REDIRECT_ORIGINS` (optional)                      | create-checkout: allowed origins for `successUrl` and `cancelUrl`, comma-separated. If unset: the production domain, its `www` alias and `http://localhost:5173`. Set it to allow preview deployments. |

## Stripe webhook

Point a Stripe webhook endpoint at `https://wmqwcnpiewfujmxaivvy.functions.supabase.co/stripe-webhook`. Subscribe it to `checkout.session.completed`, `customer.subscription.updated` and `customer.subscription.deleted`. Copy its signing secret into `STRIPE_WEBHOOK_SECRET`.
