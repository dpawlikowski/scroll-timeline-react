import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright configuration for scroll-timeline-react.
 *
 * Two test suites run in parallel:
 *  1. e2e/         — functional end-to-end tests (animations visible, DOM state correct)
 *  2. perf/        — performance benchmarks comparing native Scroll-Driven Animations
 *                    vs a hand-rolled JS scroll listener (raf loop) implementation.
 *
 * Run against the local Vite dev server (started automatically by Playwright).
 */
export default defineConfig({
  testDir: './tests',
  testMatch: ['e2e/**/*.spec.ts', 'perf/**/*.bench.ts'],
  outputDir: './tests/results',

  // Fail fast in CI; run all locally
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,

  reporter: [
    ['html', { outputFolder: 'tests/playwright-report', open: 'never' }],
    ['list'],
  ],

  use: {
    baseURL: 'http://localhost:3819',
    // Keep trace on first retry to allow debugging failures
    trace: 'on-first-retry',
    // Video on failure for easy debugging
    video: 'on-first-retry',
    // Collect screenshots on failure
    screenshot: 'only-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],

  webServer: {
    command: 'npm run build:demo && npm run preview',
    url: 'http://localhost:3819',
    reuseExistingServer: !process.env.CI,
    timeout: 120 * 1000,
  },
});
