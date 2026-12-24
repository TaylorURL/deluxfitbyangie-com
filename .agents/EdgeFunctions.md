# Edge functions

`supabase/functions/` holds the Deno backend. Every privileged write runs here: bookings, messages, checkout, media, and coach content.

## Rules

- Each folder name is the function's live URL. Merging to `main` does not deploy functions, and Stripe's dashboard holds the `stripe-webhook` URL. So never rename a function folder: the live front end would call a function that doesn't exist until someone deploys by hand.
- Each function is a `Deno.serve` handler that:
  1. answers the `OPTIONS` CORS preflight,
  2. creates a service-role client (this bypasses RLS),
  3. gets the caller from the `Authorization: Bearer <jwt>` header when auth is needed.
- Shared code lives in `_shared/`:
  - `utils/responses/CORSUtility.ts`: the CORS headers and the `json()` helper.
  - `services/auth/AuthService.ts`: `serviceClient`, `requireUser` and `requireStaff`.
- Every coach or admin function checks for staff on the server before any write. It uses `requireStaff`, or, in `invite-user`, the same check written out by hand.
- Functions import `createClient` from `jsr:@supabase/supabase-js@2`. Deno resolves JSR and npm imports itself, so there is no `package.json` here.
- A missing Stripe or Resend secret is not an error. Checkout returns `{ configured:false }` instead of pretending to charge, `stripe-webhook` does the same, and the booking email is skipped.
- Type-check with `deno check --node-modules-dir=none supabase/functions/*/index.ts`. The flag stops Deno looking in the repo's `node_modules`.

## Deploy and run

```bash
supabase link --project-ref wmqwcnpiewfujmxaivvy

for fn in create-booking send-message log-progress signed-url invite-user \
          create-checkout upsert-plan upsert-nutrition upsert-content \
          upsert-availability promo-codes \
          upload-media coach-message update-membership update-booking; do
  supabase functions deploy "$fn"
done

# Stripe calls the webhook without a JWT, so JWT checking is off for it.
supabase functions deploy stripe-webhook --no-verify-jwt

# Run locally
supabase functions serve --env-file supabase/functions/.env.local
```

## Secrets

`SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are injected automatically. Set the rest with `supabase secrets set KEY=value`.

| Secret | Read by |
| :-- | :-- |
| `RESEND_API_KEY` (optional) | create-booking |
| `STRIPE_SECRET_KEY` | create-checkout |
| `STRIPE_WEBHOOK_SECRET` | stripe-webhook |
| `STRIPE_PRICE_MEMBERSHIP`, `STRIPE_PRICE_COACHING` | create-checkout, stripe-webhook |
| `STRIPE_PRICE_SINGLE_SESSION`, `STRIPE_PRICE_LIVE_PROGRAM` | create-checkout |
| `ALLOWED_REDIRECT_ORIGINS` (optional) | create-checkout: allowed origins for `successUrl` and `cancelUrl`, comma-separated. If unset: the production domain, its `www` alias and `http://localhost:5173`. Set it to allow preview deployments. |

## Stripe webhook

Point a Stripe webhook endpoint at `https://wmqwcnpiewfujmxaivvy.functions.supabase.co/stripe-webhook`. Subscribe it to `checkout.session.completed`, `customer.subscription.updated` and `customer.subscription.deleted`. Copy its signing secret into `STRIPE_WEBHOOK_SECRET`.
