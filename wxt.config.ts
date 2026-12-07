import {execSync} from 'node:child_process';
import {defineConfig} from 'wxt';
import tailwindcss from '@tailwindcss/vite';

// See https://wxt.dev/api/reference/wxt/interfaces/inlineconfig.html
export default defineConfig({
  srcDir: 'src',
  modules: ['@wxt-dev/module-react'],
  hooks: {
    // Fetch JMdict before public/ is copied
    'build:before': () => {
      execSync('bash scripts/download-jmdict.sh', {stdio: 'inherit'});
    },
  },
  manifest: {
    name: 'jpn-lens',
    permissions: ['contextMenus', 'sidePanel', 'storage'],
  },
  vite: () => ({
    plugins: [tailwindcss()],
  }),
});
