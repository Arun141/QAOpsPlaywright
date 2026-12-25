// @ts-check
import { defineConfig, devices } from '@playwright/test';


/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.js',
  retries: 0,

  //maximum time out test can run for.
  timeout: 40*1000,
  expect : {
    timeout: 5000,
  },
  reporter : 'html',
  use: {
    actionTimeout: 10*1000,
    navigationTimeout: 30*1000,
    browserName: 'chromium',
    screenshot : 'on',
    trace : 'on',
    headless : false
  },

});

