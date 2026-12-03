import js from '@eslint/js'
import globals from 'globals'
import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs['recommended-latest'],
      reactRefresh.configs.vite,
    ],
    plugins: { react },
    settings: { react: { version: 'detect' } },
    languageOptions: {
      ecmaVersion: 2020,
      globals: {
        ...globals.browser,
        // Set at build time by `define` in vite.config.js.
        __BUILD_VERSION__: 'readonly',
      },
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },
    rules: {
      // A component used in JSX but never imported passes the build and blanks the
      // page at runtime. These two rules catch it.
      'react/jsx-uses-vars': 'error',
      'react/jsx-no-undef': 'error',
      'no-unused-vars': [
        'error',
        { varsIgnorePattern: '^_', argsIgnorePattern: '^_', ignoreRestSiblings: true },
      ],
      // Import UI only from @deluxfit/ds, never from inside its src.
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['@deluxfit/ds/src/*', '**/packages/deluxfit-design-system/src/*'],
              message:
                'Import UI from "@deluxfit/ds" (the barrel) — the design system is the single source of truth.',
            },
          ],
        },
      ],
    },
  },
  // The design system is a library, not hot-reloaded app code, so exporting
  // `cva` helpers beside components is fine.
  {
    files: ['packages/deluxfit-design-system/**/*.{js,jsx}'],
    rules: {
      'react-refresh/only-export-components': 'off',
    },
  },
  // A Context file holds its context and the provider that fills it, so it
  // exports a component beside a value.
  {
    files: ['src/context/**/*.{js,jsx}'],
    rules: {
      'react-refresh/only-export-components': 'off',
    },
  },
  // React Bits components (reactbits.dev) are copied-in library code. They are
  // exempt from the hot-reload rule, and from no-unused-vars, which wrongly flags
  // `motion.*` names used only in JSX.
  {
    files: ['src/components/reactbits/**/*.{js,jsx}'],
    rules: {
      'react-refresh/only-export-components': 'off',
      'no-unused-vars': 'off',
    },
  },
  // Config files run in Node, not the browser, so give them Node globals.
  {
    files: [
      '**/tailwind-preset.cjs',
      '**/postcss.config.js',
      '**/tailwind.config.js',
      '**/vite.config.js',
    ],
    languageOptions: {
      globals: { ...globals.node, module: 'writable', require: 'readonly' },
    },
  },
])
