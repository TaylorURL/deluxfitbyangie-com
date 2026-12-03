import { createContext, useCallback, useEffect, useMemo, useState } from 'react'
import { importChunk } from '../../services/routes/ChunkService'
import {
  DEFAULT_LOCALE,
  LOCALES,
  isSupportedLocale,
  loadContent,
  loadedContent,
} from '../../services/language/LocaleService'

const STORAGE_KEY = 'deluxfit:locale'

/**
 * The starting language: the saved choice, then the browser's language, then
 * English. Returns the default when window or navigator is missing.
 */
function detectInitialLocale() {
  if (typeof window === 'undefined') return DEFAULT_LOCALE

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored && isSupportedLocale(stored)) return stored
  } catch {
    // Private mode / disabled storage — fall through to the next signal.
  }

  const navigatorLanguages =
    (typeof navigator !== 'undefined' &&
      (navigator.languages?.length ? navigator.languages : [navigator.language])) ||
    []
  for (const tag of navigatorLanguages) {
    if (!tag) continue
    const base = tag.toLowerCase().split('-')[0]
    if (isSupportedLocale(base)) return base
  }

  return DEFAULT_LOCALE
}

const INITIAL_LOCALE = detectInitialLocale()

// Start loading a non-default language as soon as this file runs, not when the
// provider mounts, so it loads alongside the rest of startup. The effects below
// handle the result, so a failure here is ignored.
if (INITIAL_LOCALE !== DEFAULT_LOCALE) loadContent(INITIAL_LOCALE).catch(() => {})

export const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [locale, setLocaleState] = useState(INITIAL_LOCALE)
  const [content, setContent] = useState(() => loadedContent(locale))

  /*
   * The language and its content change together, only once the content has
   * loaded, so no page shows one language labelled as another.
   */
  useEffect(() => {
    if (content) return
    let active = true
    // `importChunk` retries a missing chunk and then reloads onto the current
    // build; without content the provider would render nothing.
    importChunk(() => loadContent(locale))
      .then(next => {
        if (active) setContent(next)
      })
      .catch(() => {
        /*
         * The reload happens only once per visit, so after that the content can stay
         * missing and the page blank. Errors from a rejected promise don't reach the
         * error boundary. So fall back to English, which is always loaded, and switch
         * the language with it so nothing is mislabelled.
         */
        if (!active) return
        setContent(loadedContent(DEFAULT_LOCALE))
        setLocaleState(DEFAULT_LOCALE)
      })
    return () => {
      active = false
    }
  }, [locale, content])

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = locale
    }
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(STORAGE_KEY, locale)
      } catch {
        // Storage may be unavailable; persisting is best-effort.
      }
    }
  }, [locale])

  const setLocale = useCallback(code => {
    if (!isSupportedLocale(code)) return
    const ready = loadedContent(code)
    if (ready) {
      setContent(ready)
      setLocaleState(code)
      return
    }
    importChunk(() => loadContent(code))
      .then(next => {
        setContent(next)
        setLocaleState(code)
      })
      .catch(() => {
        // The language couldn't load: stay on the current one instead of letting the error reach the page.
      })
  }, [])

  const value = useMemo(() => {
    const entry = LOCALES[locale] ?? LOCALES[DEFAULT_LOCALE]
    return {
      locale: entry.code,
      localeName: entry.name,
      content,
      locales: LOCALES,
      setLocale,
    }
  }, [locale, content, setLocale])

  if (!content) return null

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
