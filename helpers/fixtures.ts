/**
 * Playwright fixtures: ready-made things a test can ask for by name.
 *
 * Ask for `testUser` and you get a fresh user, made just for that test
 * and deleted when it ends, pass or fail. No leftover test data.
 */

import { test as base } from '@playwright/test';

import { createUser, deleteUser, type TestUser } from './supabase-api';

export const test = base.extend<{ testUser: TestUser }>({
  testUser: async ({ request }, use) => {
    const user = await createUser(request, 'signin');
    await use(user); // the test runs here
    await deleteUser(request, user.id); // clean up afterwards
  },
});

export { expect } from '@playwright/test';
