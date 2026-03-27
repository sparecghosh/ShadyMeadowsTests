// @ts-check
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',

  /* Maximum time one test can run */
  timeout: 60000,

  expect: {
    timeout: 10000,
  },

  /* Run tests sequentially — the admin dashboard test relies on a shared environment */
  fullyParallel: false,

  /* Retry failed tests once to handle platform flakiness */
  retries: 1,

  /* Single worker to avoid race conditions on a shared environment */
  workers: 1,

  /* Reporters: HTML report + console list output */
  reporter: [
    ['html', { open: 'never' }],
    ['list'],
  ],

  use: {
    baseURL: 'https://automationintesting.online',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    fullPage: true,
    video: 'retain-on-failure',
    headless: true,
    actionTimeout: 15000,
    navigationTimeout: 30000,
  },

  projects: [
    {
      name: 'chromium',
      use: { browserName: 'chromium' },
    },
  ],
});
