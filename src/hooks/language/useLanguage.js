import { useContext } from 'react'
import { LanguageContext } from '../../context/language/LanguageContext'

/** The current language code, the list of languages, and the setter. */
export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error('useLanguage must be used inside <LanguageProvider>.')
  }
  return ctx
}
