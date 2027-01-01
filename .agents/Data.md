# Data

The browser talks to Postgres directly. Row level security (RLS) is the only thing that keeps one client from reading another's rows. Never touch the database from this repo.

## Reads

- Reads go straight to Postgres under RLS, using the publishable key. A client sees only their own rows. Staff see every client's rows through the `*_select_staff` policies and `is_staff()`.
- The profile behind `isStaff` is read under `profiles_select_own`, so the database decides the role. The browser never does.

## Writes

- Every write goes through an edge function in `supabase/functions/` (see `EdgeFunctions.md`). Each function gets the caller from the JWT and checks `profiles.role = 'staff'` on the server before any coach write.
- Column grants let a user change their own name and email, never their own role. Staff get their role from a claim that `invite-user` sets. Public signup only ever creates a `client`.
- `booking_slots_taken` is read-only to the browser: grant it `select` and nothing else. The view runs as its owner, so a write through it would reach `bookings` with RLS bypassed. Bookings are created only by `create-booking`.
- The coach's hours live in `coach_availability` (the normal week) and `coach_availability_overrides` (one row per date that differs, which replaces that date's hours). Only `upsert-availability` writes them. `src/services/bookings/BookingService.js` keeps a copy of the default hours to use when the read fails, because a calendar with no open dates looks like a closed business.

## Storage

- Every storage bucket is private. `signed-url` is the only way to reach a file. It gives a 30-minute link, and only for files the caller may see: their own uploads, attachments in their own thread, or library media assigned to them or covered by `has_entitlement()`.
- A program is a name shared by library items, not a table. Its cover is a `library-media` path under `covers/`, stored in `thumbnail_url` on every item with that name. `upsert-content` sets it, and a new item takes its program's cover.

## Payments

- Stripe keys live in Supabase secrets, never in the front end. `create-checkout` sends the buyer to Stripe. `stripe-webhook` checks Stripe's signature and updates `memberships` when a checkout completes, or when a subscription changes or ends.
- Promo codes are Stripe promotion codes, each on its own coupon. Staff create them and turn them off under Promo Codes in the dashboard, through `promo-codes`. Stripe keeps the record of who used which code.

## Coach preview

- Staff can read the whole library, so their own view doesn't show what a member gets. The portal preview applies one access level's rules, so staff see exactly what a member at that level can read.
