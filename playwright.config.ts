import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: 'e2e',
  testIgnore: ['**/offline.spec.ts'],
  use: { baseURL: 'http://localhost:5198' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: { command: 'npm run dev', port: 5198, reuseExistingServer: true },
})
