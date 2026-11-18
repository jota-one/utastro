import { defineConfig, devices } from '@playwright/test'

// Load tests/e2e/.env if present (sourced by tests/e2e/run.sh)
// Variables are expected in process.env before this runs.

export default defineConfig({
  testDir: './tests/e2e/specs',
  fullyParallel: false,
  // member specs share the same test user and events — parallel files interfere
  workers: 1,
  retries: process.env.CI ? 2 : 0,
  reporter: [
    ['html', { outputFolder: 'tests/e2e/reports', open: 'never' }],
    ['list'],
  ],
  use: {
    baseURL: process.env.BASE_URL || 'http://localhost:4321',
    locale: 'fr-CH',
    screenshot: 'only-on-failure',
    // No video: it needs Playwright's own ffmpeg, versioned and garbage-collected
    // like its Chromium. The trace kept on failure already holds a screencast.
    video: 'off',
    trace: 'retain-on-failure',
  },
  // The installed Google Chrome, not Playwright's own Chromium: each Playwright
  // version pins its own build, and installing one in another project
  // garbage-collects the others — the suite then dies on a missing executable.
  projects: [{ name: 'chrome', use: { ...devices['Desktop Chrome'], channel: 'chrome' } }],
})
