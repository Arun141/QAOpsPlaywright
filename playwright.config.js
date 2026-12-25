// @ts-check
import { defineConfig, devices } from '@playwright/test';


/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',

  //maximum time out test can run for.
  timeout: 40*1000,
  expect : {
    timeout: 5000,
  },
  reporter : [
    ['list'],
    ['allure-playwright', {resultsDir: 'allure-results'}],
  ],
  use: {
    actionTimeout: 10*1000,
    navigationTimeout: 30*1000,
    browserName: 'chromium',
    headless : false
  },

});

