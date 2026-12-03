// To add a language: write its content file, add it here with a loader, and add a tab to
// LanguageSwitcher. Only the default language is in the entry bundle; the rest load on demand.

import en from '../../constants/language/EnglishContentConstants'

export const DEFAULT_LOCALE = 'en'

export const LOCALES = {
  en: { code: 'en', label: 'EN', name: 'English' },
  es: { code: 'es', label: 'ES', name: 'Español' },
}

const LOADERS = {
  en: () => Promise.resolve(en),
  es: () =>
    import('../../constants/language/SpanishContentConstants').then(module => module.default),
}

const resolved = { en }

export function isSupportedLocale(code) {
  return Object.prototype.hasOwnProperty.call(LOCALES, code)
}

// Null until the language's chunk has loaded. Lets the first screen render without waiting on a request.
export function loadedContent(code) {
  return resolved[code] ?? null
}

/** A language's content, loading its chunk the first time and keeping it after. */
export function loadContent(code) {
  const ready = resolved[code]
  if (ready) return Promise.resolve(ready)
  return LOADERS[code]().then(content => {
    resolved[code] = content
    return content
  })
}
