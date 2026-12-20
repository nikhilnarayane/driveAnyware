# DriveAnyware - MVP Starter

Responsive Next.js + Tailwind frontend, Express/MongoDB API, and Capacitor configuration for Android/iOS. This is a development starter, NOT a production-ready app.

## API structure

The backend is organized into layers under `api/`:

- `controllers/` - translate HTTP requests and responses
- `middleware/` - authentication, authorization, rate limiting, and error handling
- `config/` - database and application configuration
- `models/` - Mongoose schemas and models
- `repositories/` - database access
- `routes/` - API endpoint definitions
- `services/` - application and business logic
- `utils/` - shared helpers and error types

`api/app.js` composes the Express application; `api/server.js` connects to MongoDB and starts the server.

## Web structure

- `web/admin/` - admin-only screens
- `web/common/` - shared UI and translations
- `web/app/` - Next.js routes and page components
- `web/service/` - API client and frontend services

## Setup
1. Install Node.js and MongoDB, and ensure MongoDB is running.
2. From the project root:
   - PowerShell: `cd api; npm install; Copy-Item .env.example .env`
   - macOS/Linux: `cd api && npm install && cp .env.example .env`
3. Edit `api/.env` with a strong `JWT_SECRET`, `ADMIN_PASSWORD`, and the MongoDB connection in `MONGODB_URI`. `ADMIN_EMAIL` is the seeded superadmin login.
4. Run `npm run seed` once, then `npm run dev` (API on http://localhost:4000). `GET http://localhost:4000/health` should return `{"ok":true}`.
5. In another terminal, run `cd web && npm install && npm run dev` (web on http://localhost:3000).
6. Sign in using the seeded superadmin email/password. Register a user, approve them in Users, then toggle their access. Sign in as the user, enroll, complete lessons, and submit the exam.

API environment values:
- `MONGODB_URI` - MongoDB connection URL
- `JWT_SECRET` - long random signing secret
- `PORT` - API port; defaults to `4000`
- `WEB_ORIGIN` - comma-separated allowed web origins; for production, include `https://driveanyware-virid.vercel.app`
- `ADMIN_EMAIL` / `ADMIN_PASSWORD` - initial superadmin credentials



## Android build
Install Android Studio with the Android SDK, then start the API and MongoDB. In PowerShell:

```powershell

cd "web"
$env:NEXT_PUBLIC_API_URL = "http://10.0.2.2:4000"
npm run build
npx cap add android # first time only
npx cap sync android
npx cap open android
```

`10.0.2.2` lets the Android emulator reach the API on the development computer. For a physical phone on the same Wi-Fi network, set `NEXT_PUBLIC_API_URL` to the computer's LAN IP and add that IP to `web/android/app/src/main/res/xml/network_security_config.xml`. Allow the API port through the computer's firewall. For production, use a public HTTPS API URL and set the Render `WEB_ORIGIN` environment variable to `https://driveanyware-virid.vercel.app`. After changing the web app, rebuild and run `npx cap sync android` before building/running again in Android Studio. The Android project is in `web/android`.

## iOS build
In `web`, set `NEXT_PUBLIC_API_URL` to a public HTTPS backend URL before building, then run `npm run build`, `npx cap add ios` (first time only), `npx cap sync ios`, and `npx cap open ios`. iOS builds require macOS and Xcode.

## Implemented
- User registration with consent, approval-gated JWT login, superadmin seed
- Admin user approvals and manual subscription-access toggle
- Courses and lesson completion, persistent progress, basic scored exam
- Responsive dashboard and basic English/Marathi/Hindi labels
- Course/section translations supported in MongoDB; fallback to default content
- Basic forgot/reset password API (DEV ONLY token printed in API console)

## Not production-ready / missing
- Actual subscription payment gateway and webhook verification
- Password reset email delivery, reset UI, secure mobile token storage and refresh tokens
- Full course/document uploads, question editor, user reports, audit logs
- Complete localization of all UI and course content
- Tests, comprehensive validation, admin invitations, legal consent text, accessibility audit, and deployment hardening
- Course completion status is set on passing exam; progress percent tracks lesson completion only

## Security notes
Do not expose reset tokens in logs in production. Do not store mobile JWTs in localStorage in production. Add secure storage, email provider, payment webhooks, CSRF/CORS hardening where appropriate, validation, and rate limiting. Only use HTTPS in deployment.
