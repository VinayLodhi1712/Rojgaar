# Rojgaar

Rojgaar is a cross-platform job discovery app for finding local work, saving roles, and tracking applications. The demo runs offline by default and stores a user's saved roles and applications on the device.

## Features

- Search roles by title, company, location, and tags
- Filter by work category
- View job requirements, responsibilities, pay, and location
- Save and remove saved jobs
- Apply once per role and review saved or applied roles in My Jobs
- Persist the demo user's activity across app restarts
- Configure job alerts, application updates, and preferred work categories
- Receive category-matched alerts and application receipts in an in-app inbox
- Mark notifications read and sync preferences across sessions through the API
- Optional REST API for remote job data and activity persistence
- Expo Router navigation for Android, iOS, and web

## Run the App

Requirements: Node.js 20.19 or newer and npm.

```bash
npm install
npm run web
```

For Expo Go, use `npm start` and scan the QR code. Android Studio is required for a local Android build (`npx expo run:android`). A local iOS build requires macOS and Xcode (`npx expo run:ios`).

## Optional Local API

Start the API in a separate terminal:

```bash
npm run server
```

The API listens on port `4000`, exposes `GET /api/health` and `GET /api/jobs`, and persists per-demo-user saved jobs, applications, notification preferences, and inbox state in `server/data.json`. User routes include `GET /api/users/:id/state`, `PATCH /api/users/:id/settings`, `GET /api/users/:id/notifications`, and `PATCH /api/users/:id/notifications/:notificationId`.

The web development preview connects to `http://localhost:4000` automatically when no API URL is set. For native devices or a different API host, set `EXPO_PUBLIC_API_URL` before starting Expo:

```text
EXPO_PUBLIC_API_URL=http://localhost:4000
```

Use the computer's LAN IP instead of `localhost` when connecting from a physical phone, then restart Expo. Without this setting, the app continues to use device-local storage. If the API is unavailable, the app keeps working with local data.

This API is an unauthenticated learning/demo service intended for local development. Do not expose it publicly or use it for real applicant data without authentication, authorization, input validation, and production storage.

## Project Checks

```bash
npm run typecheck
npx expo install --check
```

Job listings are sample content for the portfolio demo and are not live vacancies.