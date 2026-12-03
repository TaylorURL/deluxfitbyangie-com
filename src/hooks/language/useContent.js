import { useLanguage } from './useLanguage'

/**
 * useContent — the active locale's full content tree. Components import this
 * instead of reading hardcoded copy, so switching the language re-renders every
 * surface with the right translation.
 */
export function useContent() {
  return useLanguage().content
}
