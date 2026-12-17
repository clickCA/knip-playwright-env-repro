import { defineConfig } from '@playwright/test';

const baseURL = process.env.TEST_URL;

if (!baseURL) {
  throw new Error('TEST_URL is required to run browser tests');
}

export default defineConfig({
  testDir: './tests',
  use: { baseURL },
});
