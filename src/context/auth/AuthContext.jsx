import { createContext, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { importChunk } from '@/services/routes/ChunkService'

export const AuthContext = createContext(null)

/*
 * The Supabase client is loaded on demand, not imported, so its 57KB SDK stays
 * out of the first-load bundle of pages with no account. The promise is cached
 * and shared by every caller.
 */
let clientPromise = null
const clientWaiters = []

function client() {
  if (!clientPromise) {
    clientPromise = importChunk(() => import('@/services/supabase/SupabaseService'))
      .then(m => m.supabase)
      .catch(error => {
        // Don't cache a failure: a chunk missing after a deploy would fail every
        // later call too. Dropping it lets the next call try again.
        clientPromise = null
        throw error
      })
    while (clientWaiters.length) clientWaiters.pop()()
  }
  return clientPromise
}

/*
 * Every auth event starts with a call below asking for the client, so a
 * listener added before that first call can't miss one.
 */
function onClientRequested(notify) {
  if (clientPromise) {
    notify()
    return () => {}
  }
  clientWaiters.push(notify)
  return () => {
    const index = clientWaiters.indexOf(notify)
    if (index >= 0) clientWaiters.splice(index, 1)
  }
}

const AUTH_STORAGE_KEY = 'deluxfit:auth'

/*
 * Whether this visit has an account to check: a stored session, or a token or
 * code in the URL from an auth email. Without either, the visitor is signed
 * out, and the SDK isn't loaded until something needs it.
 */
function hasAccountToResolve() {
  if (typeof window === 'undefined') return true
  const { hash, search } = window.location
  if (hash.includes('access_token') || hash.includes('error') || search.includes('code=')) {
    return true
  }
  try {
    return window.localStorage.getItem(AUTH_STORAGE_KEY) !== null
  } catch {
    return true
  }
}

/**
 * Identity comes from getUser(), which asks the auth server, on mount and on
 * every auth event. getSession() only reads browser storage, so nothing about
 * access is taken from it. The profile (id, role, full_name, email) loads when
 * the user id changes, under `profiles_select_own`, so the database decides the
 * role. Role changes go through the `invite-user` edge function, never here.
 */
export function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [profileLoading, setProfileLoading] = useState(false)
  const lastLoadedUserIdRef = useRef(null)

  useEffect(() => {
    let active = true
    let listener = null

    let hydrated = false

    const hydrate = () => {
      if (hydrated) return
      hydrated = true
      client()
        .then(async supabase => {
          const verify = async nextSession => {
            if (!nextSession) {
              if (!active) return
              setSession(null)
              setUser(null)
              setLoading(false)
              return
            }
            const { data, error } = await supabase.auth.getUser()
            if (!active) return
            setSession(error ? null : nextSession)
            setUser(error ? null : (data.user ?? null))
            setLoading(false)
          }

          const { data } = await supabase.auth.getSession()
          if (!active) return
          await verify(data.session ?? null)
          listener = supabase.auth.onAuthStateChange((_event, nextSession) => {
            verify(nextSession ?? null)
          }).data
        })
        .catch(() => {
          // The SDK couldn't load, so treat the visitor as signed out. Leaving `loading`
          // set would keep the header and portal spinning for the whole visit. Nothing
          // here grants access, and a signed-in user gets their session back on reload.
          if (!active) return
          setSession(null)
          setUser(null)
          setLoading(false)
        })
    }

    if (hasAccountToResolve()) {
      hydrate()
      return () => {
        active = false
        listener?.subscription?.unsubscribe()
      }
    }

    // Settle on signed out now; the listener for a later sign-in is added as soon
    // as anything asks for the client.
    setLoading(false)
    const stopWatching = onClientRequested(hydrate)

    return () => {
      active = false
      stopWatching()
      listener?.subscription?.unsubscribe()
    }
  }, [])

  useEffect(() => {
    const userId = user?.id ?? null
    if (!userId) {
      setProfile(null)
      lastLoadedUserIdRef.current = null
      return
    }
    if (lastLoadedUserIdRef.current === userId) return

    let active = true
    setProfileLoading(true)
    client()
      .then(supabase =>
        supabase
          .from('profiles')
          .select('id, role, full_name, email')
          .eq('id', userId)
          .maybeSingle()
      )
      .then(({ data, error }) => {
        if (!active) return
        if (error) {
          setProfile(null)
        } else {
          setProfile(data ?? null)
          lastLoadedUserIdRef.current = userId
        }
        setProfileLoading(false)
      })
      .catch(() => {
        // No client means no profile. Clear the loading flag either way, or anything
        // waiting on it waits forever.
        if (!active) return
        setProfile(null)
        setProfileLoading(false)
      })
    return () => {
      active = false
    }
  }, [user])

  const signIn = useCallback(async ({ email, password }) => {
    const supabase = await client()
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw error
  }, [])

  /**
   * Public signup only ever creates a `client`: the `role` column defaults to
   * `'client'` and the `handle_new_user()` trigger turns unknown roles into
   * `'client'`. Staff are created through the `invite-user` edge function.
   */
  const signUp = useCallback(async ({ email, password, fullName }) => {
    const supabase = await client()
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName } },
    })
    if (error) throw error
    return { needsConfirmation: !data.session }
  }, [])

  const signOut = useCallback(async () => {
    const supabase = await client()
    await supabase.auth.signOut()
  }, [])

  /**
   * Send a password-reset email. Its link opens `/update-password`, where the
   * user sets a new password.
   */
  const requestPasswordReset = useCallback(async ({ email }) => {
    const origin = typeof window !== 'undefined' ? window.location.origin : ''
    const supabase = await client()
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: origin ? `${origin}/update-password` : undefined,
    })
    if (error) throw error
  }, [])

  /** Set a new password for the signed-in session; used by `/update-password` after a recovery or invite link. */
  const updatePassword = useCallback(async ({ password }) => {
    const supabase = await client()
    const { error } = await supabase.auth.updateUser({ password })
    if (error) throw error
  }, [])

  const value = useMemo(() => {
    const role = profile?.role ?? null
    return {
      session,
      user,
      profile,
      role,
      isStaff: role === 'staff',
      isClient: role === 'client',
      loading,
      profileLoading,
      signIn,
      signUp,
      signOut,
      requestPasswordReset,
      updatePassword,
    }
  }, [
    session,
    user,
    profile,
    loading,
    profileLoading,
    signIn,
    signUp,
    signOut,
    requestPasswordReset,
    updatePassword,
  ])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
