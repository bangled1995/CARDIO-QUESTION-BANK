# Nephrology Masterclass

European Specialty Examination in Nephrology (ESENeph) study platform built with **React + Vite + TypeScript**, an **Express** backend (`server.ts`) for server-side Gemini API orchestration, and **Cloud Firestore + Firebase Authentication** for persistent clinical question bank governance and learner progress.

---

## Requirements

- **Node.js**: `>=22.18.0` (uses Node.js 22 native TypeScript execution for `node server.ts`; verified on Node `v22.23.5`)
- **npm**: `>=10`
- **Firebase Project**: Pre-configured Starter Tier Firebase client configuration in `firebase-applet-config.json` (Project ID: `xerotic-smithy-7smzh`, Firestore Database ID: `ai-studio-3dabf7f4-1ce4-4e43-9eb2-c8ca3e2525eb`).

---

## Installation & Local Commands

```bash
# Install all dependencies (including Vite build dependencies)
npm install

# Start integrated development server (Express + Vite middleware on http://0.0.0.0:3000)
npm run dev

# Run TypeScript typechecking
npm run lint

# Build production frontend bundle into dist/
npm run build

# Start production server (serves compiled dist/ and /api/* routes)
NODE_ENV=production npm start
```

| Purpose | Exact Command |
|---|---|
| Install | `npm install` (or `npm ci --include=dev` in CI/CD) |
| Typecheck | `npm run lint` |
| Production Build | `npm run build` |
| Production Start | `npm start` (`node server.ts`, requires `NODE_ENV=production`) |

---

## Environment Variables

Copy `.env.example` to `.env` for local development, or configure these keys in your hosting provider's Environment / Secrets dashboard.

| Variable | Side | Required | Purpose |
|---|---|---|---|
| `GEMINI_API_KEY` | Server-only | Yes (for AI features) | Google Gemini API key used strictly by `server.ts` `/api/*` endpoints. **Never** prefix with `VITE_` or expose to the browser. |
| `NODE_ENV` | Server | Yes (production) | Set to `production` so Express serves `dist/` static assets without booting the Vite dev server. |
| `PORT` | Server | Optional (default `3000`) | HTTP listen port injected by the hosting platform. Server binds to `0.0.0.0:$PORT`. |
| `APP_URL` | Server | Recommended | Public HTTPS URL of your deployed service. |
| `CRON_SECRET` | Server-only | Optional | Bearer / `x-cron-secret` token for authenticated external cron triggers to `POST /api/evidence/cron/run`. |
| `EVIDENCE_CHECK_INTERVAL_HOURS` | Server | Optional (default `24`) | In-process evidence check interval (`6`, `12`, `24`, or `48`). |
| `DISABLE_IN_PROCESS_EVIDENCE_TIMER` | Server | Optional (`false`) | Set to `true` on sleeping containers if evidence polling is driven exclusively by an external HTTP cron job. |
| `ADMIN_ALERT_WEBHOOK_URL` | Server-only | Optional | Optional HTTPS webhook endpoint for administrator evidence alerts. |
| `VITE_QBANK_SOURCE_MODE` | Build-time (`VITE_`) | Optional (default `firestore`) | `firestore` keeps Cloud Firestore `/questions` as the authoritative source; `legacy` enables emergency read-only rollback. |

Non-secret Firebase client configuration (`projectId`, `apiKey`, `authDomain`, `firestoreDatabaseId`, `appId`) lives in `firebase-applet-config.json` and is governed by `firestore.rules`. No Firebase Admin SDK or service-account private keys are used.

---

## Production Deployment Steps (Free Node.js Web Service)

This repository deploys cleanly as a single Node.js Web Service on providers such as **Render**, **Railway**, or **Fly.io**:

1. Connect the existing **private GitHub repository** to your hosting provider.
2. Configure build & start settings:
   - **Node Version**: `22` (`>=22.18.0`, declared in `package.json` `engines.node`).
   - **Build Command**: `npm ci --include=dev && npm run build` (or `npm install && npm run build`).
   - **Start Command**: `NODE_ENV=production npm start` (make sure `NODE_ENV=production` is set in environment variables if the platform only runs `npm start`).
   - **Health Check Path**: `/api/health` (returns HTTP `200` JSON without touching Gemini or Firestore quota).
3. Add environment variables (`GEMINI_API_KEY`, `NODE_ENV=production`, `APP_URL=https://<your-host>`, optional `CRON_SECRET`, `VITE_QBANK_SOURCE_MODE=firestore`).
4. **Firebase Authentication Setup (Mandatory for New Domain)**:
   - Open Firebase Console -> **Authentication -> Settings -> Authorized domains**.
   - Add your deployed production hostname (e.g., `your-service.onrender.com`) so Google Sign-In popup/auth flows succeed over HTTPS.
5. **Preserve Existing Firestore Data**:
   - Do **not** create a new Firebase project, enable billing, modify `firestore.rules`, or re-run the bulk Q-bank migration (`1,002` ESENeph questions are already live in `ai-studio-3dabf7f4-1ce4-4e43-9eb2-c8ca3e2525eb`). Production server startup performs zero automatic Firestore writes or seeding.

---

## Known Free Hosting Limitations

Free Node.js tiers (e.g., Render Free, Railway Trial/Hobby, Fly.io free allowances) enforce container sleep after inactivity and ephemeral container filesystems:

1. **Cold Starts & Server Sleep**:
   - After periods of inactivity, the container may sleep; the first incoming request takes a few seconds to wake.
   - In-process `setInterval` timers for automatic evidence surveillance (`rescheduleBackgroundEvidenceMonitor`) do not survive container sleep. For unattended 24-hour evidence checks, configure an external HTTP cron job (e.g., GitHub Actions / cron-job.org / Cloud Scheduler) to call `POST /api/evidence/cron/run` with `Authorization: Bearer $CRON_SECRET`, and optionally set `DISABLE_IN_PROCESS_EVIDENCE_TIMER="true"`.
2. **Ephemeral Local Disk Storage**:
   - Core question bank records, AI drafts, specialist approvals, guidelines/trials synced to Firestore, learner progress, and exam sessions persist durably in **Cloud Firestore**.
   - However, **Admin PDF/Document Uploads** (`uploads/` via `POST /api/documents/upload`) and **local surveillance polling telemetry cache** (`data/evidence-surveillance-state.json`) reside on the container's ephemeral disk and will reset on redeploy or container replacement unless external object storage is added later.
3. **Firebase Spark (Starter Tier) Quota**:
   - Free Firestore daily read/write quotas reset daily. Session index caching (`sessionStorage`) and bounded paginated queries are enabled by default to minimize Firestore read consumption.
