import { defineConfig, devices } from '@playwright/test';

const PORT = Number(process.env.E2E_PORT ?? 3100);

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  // Visual baselines are the Figma frame exports, saved as tests/visual/baseline/<name>.png
  snapshotPathTemplate: 'tests/visual/baseline/{arg}{ext}',
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: 'retain-on-failure',
    // Optional: point at an installed Chromium when Playwright's own download is unavailable
    launchOptions: { executablePath: process.env.PW_CHROMIUM_PATH || undefined },
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  // Serves the production build (run `npm run build` first). The mock API is switched on explicitly.
  webServer: {
    command: `npx next start -p ${PORT}`,
    url: `http://localhost:${PORT}/ar/doctor/login`,
    reuseExistingServer: !process.env.CI,
    env: { MOCK_API: 'true' },
    timeout: 60_000,
  },
});
