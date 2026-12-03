// @ts-check
const { defineConfig } = require('@playwright/test');

// Each checkout can test itself on its own port: SITE_PORT=8941 npx playwright test
// Without it, a server already listening on 8787 from another checkout would be reused.
const PORT = Number(process.env.SITE_PORT) || 8787;
const BASE = `http://127.0.0.1:${PORT}`;

module.exports = defineConfig({
  testDir: './tests',
  timeout: 15000,
  fullyParallel: true,
  reporter: 'list',
  use: {
    baseURL: BASE,
    browserName: 'chromium',
    headless: true,
  },
  webServer: {
    command: `python3 scripts/serve.py ${PORT}`,
    url: BASE,
    reuseExistingServer: true,
    timeout: 10000,
  },
});
