export default {
  presets: [require('./packages/deluxfit-design-system/TailwindPresetConfig.cjs')],
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
    './packages/deluxfit-design-system/**/*.{js,jsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: '1.5rem',
      screens: {
        '2xl': '1200px',
      },
    },
    extend: {
      fontWeight: {
        // The app writes weights as numbers (`font-700`); Tailwind needs them named here.
        500: '500',
        600: '600',
        700: '700',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}
