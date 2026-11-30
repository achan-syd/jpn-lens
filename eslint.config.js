import {defineConfig} from 'eslint/config';
import gts from 'gts';
import reactHooks from 'eslint-plugin-react-hooks';

export default defineConfig(
  {ignores: ['.output', '.wxt', 'node_modules']},
  ...gts,
  reactHooks.configs.flat.recommended,
  // gts treats eslint.config.js as CommonJS, but this project uses ES modules.
  {files: ['eslint.config.js'], languageOptions: {sourceType: 'module'}},
);
