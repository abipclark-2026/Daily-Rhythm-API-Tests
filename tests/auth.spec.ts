/**
 * Sign-in. Spec: Security.
 *
 * The app signs people in with an emailed code. Tests can't read email,
 * so these test users sign in with a password through the same sign-in service.
 *
 * YOUR JOB: replace the '???' with the status code you expect, then run: npm test
 */

import { expect, test } from '../helpers/fixtures';
import { signIn } from '../helpers/supabase-api';

test.describe('Sign-in', () => {
  // Example, already done: the happy path.
  test('signs in with the right password and gets a token', async ({ request, testUser }) => {
    const response = await signIn(request, testUser.email, testUser.password);

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.access_token).toBeTruthy(); // the "pass" the app sends with every request
    expect(body.user.email).toBe(testUser.email);
  });

  test('rejects a wrong password', async ({ request, testUser }) => {
    const response = await signIn(request, testUser.email, 'not-the-password');

    expect(response.status()).toBe(400);
  });
});
