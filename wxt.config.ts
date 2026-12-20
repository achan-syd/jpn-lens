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
    // Fetch the dictionaries before public/ is copied
    'build:before': () => {
      execSync('bash scripts/download-jmdict.sh', {stdio: 'inherit'});
      execSync('bash scripts/download-jlpt.sh', {stdio: 'inherit'});
    },
  },
  manifest: {
    name: 'jpn-lens',
    permissions: ['contextMenus', 'sidePanel', 'storage'],
    action: {default_title: 'jpn-lens'},
  },
  vite: ({mode}) => ({
    plugins: [
      tailwindcss(),
      {
        name: 'print-decomposed-segments',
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

/** One line per segment, in the terminal running `pnpm dev`. */
function logDecompositionResult({text, segments}: DecompositionResult): void {
  console.log(styleText('bold', '\njpn-lens selection:'));
  console.log(text);
  console.log(
    styleText('bold', `decomposed into ${segments.length} segments:`),
  );
  segments.forEach(segment => console.log(toColoredLine(segment)));
}

function toColoredLine(segment: unknown): string {
  return inspect(segment, {colors: true, depth: null, breakLength: Infinity});
}
