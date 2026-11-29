import { defineConfig } from 'wxt';
import tailwindcss from '@tailwindcss/vite';

// See https://wxt.dev/api/reference/wxt/interfaces/inlineconfig.html
export default defineConfig({
  srcDir: 'src',
  modules: ['@wxt-dev/module-react'],
  manifest: {
    name: 'jpn-lens',
    permissions: ['contextMenus', 'sidePanel', 'storage'],
  },
  vite: () => ({
    plugins: [tailwindcss()],
  }),
});
