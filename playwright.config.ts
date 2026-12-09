import { defineConfig } from '@playwright/test'

const BASE = 'http://localhost:4174/azalea-corporate-concept/'

export default defineConfig({
  testDir: 'tests',
  workers: 4,
  retries: 0,
  reporter: [['list'], ['html', { outputFolder: 'playwright-report', open: 'never' }]],
  use: { baseURL: BASE, channel: 'chrome', trace: 'retain-on-failure' },
  webServer: {
    command: 'npm run build && node tests/serve-dist.mjs 4174',
    url: BASE,
    reuseExistingServer: true,
    timeout: 240000,
  },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1440, height: 900 } } },
    { name: 'mobile', use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
  ],
})
