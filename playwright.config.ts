import { defineConfig, devices } from '@playwright/test';

const PORT = 4173;

/** End-to-end tests run against the assembled production build, served as GitHub Pages serves it. */
export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: `http://localhost:${String(PORT)}/TesseraShowcase/bank/`,
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    // A phone-sized viewport in Chromium: the layout, not the browser engine, is under test.
    { name: 'phone', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    command: `npm run build && npm run preview -- --port ${String(PORT)} --strictPort`,
    url: `http://localhost:${String(PORT)}/TesseraShowcase/`,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
