import {defineConfig} from 'eslint/config';
import gts from 'gts';
import reactHooks from 'eslint-plugin-react-hooks';

// The inside of a service. Other code may only use its public API
// (the service's `index.ts`).
const SERVICE_INTERNALS = ['@/services/*/*'];

const USE_PUBLIC_API = {
  group: SERVICE_INTERNALS,
  message: 'Import a service through its index.ts, not its internals.',
};

export default defineConfig(
  {ignores: ['.output', '.wxt', 'node_modules']},
  ...gts,
  reactHooks.configs.flat.recommended,
  // gts treats eslint.config.js as CommonJS, but this project uses ES modules.
  {files: ['eslint.config.js'], languageOptions: {sourceType: 'module'}},
  {
    files: ['src/**/*.{ts,tsx}'],
    rules: {'no-restricted-imports': ['error', {patterns: [USE_PUBLIC_API]}]},
  },
  {
    // Components only render. They get their data through a hook, so they
    // may import types from a service but nothing else.
    files: ['src/entrypoints/sidepanel/{sections,ui}/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': 'off',
      '@typescript-eslint/no-restricted-imports': [
        'error',
        {
          patterns: [
            USE_PUBLIC_API,
            {
              group: ['@/services/**'],
              allowTypeImports: true,
              message: 'Components only render. Get data through a hook.',
            },
          ],
        },
      ],
    },
  },
);
