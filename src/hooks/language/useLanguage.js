import { useContext } from 'react'
import { LanguageContext } from '../../context/language/LanguageContext'

/**
 * useLanguage — active locale code, locale registry, and setter. For toggles,
 * switchers, and any UI that needs to react to the language itself rather than
 * the translated copy.
 */
export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error('useLanguage must be used inside <LanguageProvider>.')
  }
  return ctx
}
