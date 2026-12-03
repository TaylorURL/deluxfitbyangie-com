import { clsx } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

// tailwind-merge reads `font-400`..`font-700` as font families, so `font-400` would cancel
// `font-display`. Naming them puts them in the weight group.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-weight': [{ font: ['400', '500', '600', '700'] }],
    },
  },
})

// The later Tailwind class wins a conflict: `cn('p-2', 'p-4')` gives `'p-4'`.
export function cn(...inputs) {
  return twMerge(clsx(inputs))
}
