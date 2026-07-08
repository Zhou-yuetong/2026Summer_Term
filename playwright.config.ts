import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  use: {
    headless: false,
    viewport: { width: 1920, height: 1080 },
    actionTimeout: 10000,
    navigationTimeout: 20000
  },
  webServer: {
    command: 'npm run dev',
    port: 4173,
    reuseExistingServer: false
  }
});
