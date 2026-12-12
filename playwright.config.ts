import {defineConfig} from '@playwright/test';

export default defineConfig({
  testDir: 'e2e',
  testMatch: '**/*.e2e.ts', // keeps Vitest from picking these up
});
