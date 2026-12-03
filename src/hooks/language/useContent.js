import { useLanguage } from './useLanguage'

/** The current language's content. Read page text from this, not hardcoded strings. */
export function useContent() {
  return useLanguage().content
}
