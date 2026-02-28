import type { Options } from '@wdio/types';

export const config: Options.Testrunner = {
  // ============ Runner Configuration ============
  runner: 'local',
  port: 4444,

  // ============ Specs Configuration ============
  specs: ['./tests/**/*.spec.ts'],
  exclude: [],

  // ============ Capabilities ============
  capabilities: [
    {
      browserName: 'chrome',
      'goog:chromeOptions': {
        args: process.env.HEADLESS ? ['--headless', '--no-sandbox', '--disable-dev-shm-usage'] : [],
        w3c: true,
      },
      acceptInsecureCerts: true,
    },
  ],

  // ============ Test Framework ============
  framework: 'mocha',
  mochaOpts: {
    timeout: 60000,
    require: ['ts-node/register'],
  },

  // ============ Reporters ============
  reporters: ['spec'],
  reporterOptions: {
    outputDir: './test-results',
  },

  // ============ Test Services ============
  services: [],

  // ============ Connection Options ============
  hostname: 'localhost',
  port: 4444,

  // ============ Timeouts ============
  waitforTimeout: 10000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 3,

  // ============ Before & After Hooks ============
  onPrepare: function (config, capabilities) {
    console.log('='.repeat(50));
    console.log('Orange HRM Test Automation Framework');
    console.log('='.repeat(50));
    console.log(`Starting tests with ${capabilities[0].browserName} browser`);
  },

  before: async function (capabilities, specs) {
    // Global setup before all tests
    console.log('Setting up test environment...');

    // Set implicit wait
    await browser.setTimeout({ implicit: 5000 });

    // Maximize window
    const window = await browser.getWindowSize();
    if (window.width < 1920 || window.height < 1080) {
      await browser.maximizeWindow();
    }
  },

  beforeSession: function (config, capabilities, specs) {
    console.log(`Starting session for ${capabilities.browserName}`);
  },

  beforeTest: function (test, context) {
    console.log(`\nStarting test: ${test.title}`);
  },

  afterTest: async function (test, context, { error, result, duration, passed, retries }) {
    if (!passed) {
      const screenshot = await browser.takeScreenshot();
      const filename = `./screenshots/${test.title}-${Date.now()}.png`;
      console.log(`Screenshot saved: ${filename}`);
    }
  },

  after: async function (result, capabilities, specs) {
    // Global cleanup after all tests
    console.log('\nClosing test environment...');

    // Clear cookies and local storage
    await browser.deleteAllCookies();
    await browser.execute(() => window.localStorage.clear());
  },

  onComplete: function (exitCode, config, capabilities, results) {
    console.log('='.repeat(50));
    console.log('Test execution completed');
    console.log(`Exit Code: ${exitCode}`);
    console.log('='.repeat(50));
  },

  // ============ Debugging ============
  logLevel: 'info',
  bail: 0,
  baseUrl: process.env.BASE_URL || 'http://localhost:8080',
};
