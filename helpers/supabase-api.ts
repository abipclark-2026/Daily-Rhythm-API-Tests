/**
 * Small helpers for calling the Daily Rhythm backend (Supabase) over HTTP.
 *
 * Two kinds of calls:
 * - As the app:   publishable key + the signed-in person's token. The security rules (RLS) apply.
 * - As an admin:  secret key. Used ONLY to create and delete test users, never to check behavior.
 */

import { randomUUID } from 'node:crypto';
import type { APIRequestContext, APIResponse } from '@playwright/test';

function setting(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is missing. Copy .env.example to .env and fill it in.`);
  return value;
}

const publishableKey = () => setting('SUPABASE_PUBLISHABLE_KEY');
const secretKey = () => setting('SUPABASE_SECRET_KEY');

/** Headers for a request made the way the app makes it. Pass a token to be signed in. */
export function appHeaders(accessToken?: string): Record<string, string> {
  const headers: Record<string, string> = { apikey: publishableKey() };
  if (accessToken) headers.Authorization = `Bearer ${accessToken}`;
  return headers;
}

export type TestUser = { id: string; email: string; password: string };

/** Make a brand-new confirmed user with a random email and password. */
export async function createUser(request: APIRequestContext, label = 'user'): Promise<TestUser> {
  const email = `${label}-${randomUUID().slice(0, 8)}@example.com`;
  const password = `Test-${randomUUID()}`;

  const response = await request.post('/auth/v1/admin/users', {
    headers: { apikey: secretKey() },
    data: { email, password, email_confirm: true },
  });
  if (!response.ok()) {
    throw new Error(`Couldn't create a test user: ${response.status()} ${await response.text()}`);
  }

  const body = await response.json();
  return { id: body.id, email, password };
}

/** Delete a test user. Their households, tasks and checkmarks go with them. */
export async function deleteUser(request: APIRequestContext, userId: string): Promise<void> {
  await request.delete(`/auth/v1/admin/users/${userId}`, { headers: { apikey: secretKey() } });
}

/** Sign in with email and password. Returns the raw response so tests can check the status. */
export function signIn(request: APIRequestContext, email: string, password: string): Promise<APIResponse> {
  return request.post('/auth/v1/token?grant_type=password', {
    headers: appHeaders(),
    data: { email, password },
  });
}
