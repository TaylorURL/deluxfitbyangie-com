import { clsx } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

/*
 * tailwind-merge reads `font-400`..`font-700` as font families, so `font-400`
 * would cancel `font-display`. Naming them puts them in the weight group.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-weight': [{ font: ['400', '500', '600', '700'] }],
    },
  },
})

/**
 * Joins class names with clsx and resolves Tailwind conflicts with twMerge, so
 * the later class wins: `cn('p-2', 'p-4')` gives `'p-4'`.
 *
 * @param {...any} inputs - clsx-compatible class values
 * @returns {string} merged, conflict-resolved class string
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs))
}
