import {execSync} from 'node:child_process';
import {inspect, styleText} from 'node:util';
import {defineConfig} from 'wxt';
import tailwindcss from '@tailwindcss/vite';
import {
  DECOMPOSED_EVENT,
  type DecompositionResult,
} from './src/config/devServerEvents';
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
    plugins: [
      tailwindcss(),
      {
        name: 'print-decomposed-words',
        configureServer(server) {
          server.hot.on(DECOMPOSED_EVENT, logDecompositionResult);
        },
      },
    ],
    define: toFeatureConstants(mode),
  }),
});

/** Each feature as a build constant, so the build drops what is off. */
function toFeatureConstants(mode: string) {
  const features = getFeatures(mode);
  return {
    __HIGHLIGHT_DECOMPOSITION__: JSON.stringify(
      features.highlightDecomposition,
    ),
    __LOG_DECOMPOSITION__: JSON.stringify(features.logDecomposition),
  };
}

/** One line per word, in the terminal running `pnpm dev`. */
function logDecompositionResult({text, words}: DecompositionResult): void {
  console.log(styleText('bold', '\njpn-lens selection:'));
  console.log(text);
  console.log(styleText('bold', `decomposed into ${words.length} words:`));
  words.forEach(word => console.log(toColoredLine(word)));
}

function toColoredLine(word: unknown): string {
  return inspect(word, {colors: true, depth: null, breakLength: Infinity});
}
