# Daily Rhythm API tests

API tests for **Daily Rhythm**, a family routine app (Expo + Supabase), written with **Playwright + TypeScript**.

The app's code is private. These tests treat it as a black box: they call its backend over HTTP, the same way the app does, against a separate **staging** project that only holds test data.

## What's covered

| Area | Status |
| --- | --- |
| Sign-in | In progress |
| Households: create, join with an invite code, expired and wrong codes | Planned |
| Data security: each family sees only its own data; personal tasks stay private | Planned |

## Run it

```
npm install
cp .env.example .env    # then fill in the staging values
npm test
npm run report          # open the HTML report
```
