import {execSync} from 'node:child_process';
import {defineConfig} from 'wxt';
import tailwindcss from '@tailwindcss/vite';
import {getFeatures} from './src/config/features';

// See https://wxt.dev/api/reference/wxt/interfaces/inlineconfig.html
export default defineConfig({
  srcDir: 'src',
  modules: ['@wxt-dev/module-react'],
  // Keep the dev Chrome profile, so downloaded models survive restarts
  webExt: {
    chromiumArgs: ['--user-data-dir=./.wxt/chrome-data'],
  },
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
  vite: ({mode}) => ({
    plugins: [tailwindcss()],
    // Turn each feature into a constant, so the build drops what is off
    define: {
      __HIGHLIGHT_DECOMPOSITION__: JSON.stringify(
        getFeatures(mode).highlightDecomposition,
      ),
    },
  }),
});
