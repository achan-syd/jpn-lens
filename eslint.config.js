import {defineConfig} from 'eslint/config';
import gts from 'gts';
import reactHooks from 'eslint-plugin-react-hooks';

// The inside of a module. Other code may only use its public API
// (`index.ts` or `ui.ts`).
const MODULE_INTERNALS = [
  '@/modules/*/components/**',
  '@/modules/*/hooks/**',
  '@/modules/*/storage/**',
  '@/modules/*/model/**',
  '@/modules/*/providers/**',
  '@/modules/*/languages/**',
  '@/modules/*/search/**',
];

const USE_PUBLIC_API = {
  group: MODULE_INTERNALS,
  message:
    'Import a module through its public API (index.ts or ui.ts), not its internals.',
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
    // Components only render. They get their data through a hook.
    files: ['src/modules/*/components/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            USE_PUBLIC_API,
            {
              group: ['**/storage/**', '**/providers/**'],
              message: 'Components only render. Get data through a hook.',
            },
          ],
        },
      ],
    },
  },
);
