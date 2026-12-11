import { defineConfig } from '@playwright/test';

// Read .env on your PC. On GitHub Actions the same values come from repository secrets.
try {
  process.loadEnvFile('.env');
} catch {
  // No .env file: fine in CI.
}

export default defineConfig({
  testDir: './tests',
  fullyParallel: true, // every test makes its own users, so tests can run at the same time
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: process.env.SUPABASE_URL,
  },
});
