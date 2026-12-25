// @ts-check
import {  devices } from '@playwright/test';


/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = {
  testDir: './tests',
  retries : 1,
  workers: 3,
  //maximum time out test can run for.
  timeout: 40*1000,
  expect : {
    timeout: 5000,
  },
  reporter : 'html',
  projects: [
    {
      name : 'safari',
      use: {
            browserName: 'webkit',
            headless : true,
            screenshot : 'on',
            trace : 'on',
            ...devices['iPhone 11'],
          }
    },
    {
      name : 'chrome',
      use: {
            browserName: 'chromium',
            headless : false,
            screenshot : 'on',
            video: 'retain-on-failure',
            ignoreHttpsErrors:true,
            permissions:['geolocation'],
            trace : 'on',
            // viewport : {width:720,height:720}
          }
    }
  ],

};

module.exports = config;