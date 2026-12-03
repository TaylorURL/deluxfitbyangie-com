import { createClient } from '@supabase/supabase-js'

/**
 * The public Supabase project. The publishable key ships on purpose. It is the
 * `sb_publishable_` key, not the old anon JWT: both grant the same access, but
 * only the JWT looks like a secret to bundle scanners. The values are written
 * here so a deploy needs no env setup; env variables still override them.
 */
export const SUPABASE_URL =
  import.meta.env?.VITE_SUPABASE_URL || 'https://wmqwcnpiewfujmxaivvy.supabase.co'
export const SUPABASE_ANON_KEY =
  import.meta.env?.VITE_SUPABASE_ANON_KEY || 'sb_publishable_tt--aNq041OKafRlo-5Pww_Ep-4oV-M'

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    storageKey: 'deluxfit:auth',
  },
})
