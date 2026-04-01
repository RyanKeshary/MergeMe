# MergeMe

MergeMe is a campus builder directory plus project collaboration board designed for hackathons, student teams, and peer discovery.

The platform combines:
- verified sign-in,
- profile-first discovery,
- project posting,
- skill-based matching,
- applications/bookmarks/notifications,
- and onboarding-to-activation workflow.

## Table of Contents

- [1. Product Overview](#1-product-overview)
- [2. Current Build Scope](#2-current-build-scope)
- [3. Tech Stack](#3-tech-stack)
- [4. Architecture](#4-architecture)
- [5. Route Map](#5-route-map)
- [6. API Reference](#6-api-reference)
- [7. Data Model](#7-data-model)
- [8. Local Setup](#8-local-setup)
- [9. Environment Variables](#9-environment-variables)
- [10. Auth and Session Behavior](#10-auth-and-session-behavior)
- [11. Database and Prisma Workflows](#11-database-and-prisma-workflows)
- [12. Scripts](#12-scripts)
- [13. Known Issues and Troubleshooting](#13-known-issues-and-troubleshooting)
- [14. Development Guidelines](#14-development-guidelines)
- [15. Deployment Notes](#15-deployment-notes)

## 1. Product Overview

MergeMe helps students:
- present strong technical profiles,
- find relevant people/projects quickly,
- and connect through explainable matching.

Core product intention:
- Personal profile quality first.
- Transparent matching score logic.
- Fast project-owner workflows.
- Campus-network trust boundaries.

## 2. Current Build Scope

Implemented in this repository (code-level):
- Google OAuth sign-in through NextAuth.
- Authenticated app shell and onboarding flow.
- Profile onboarding wizard with:
  - basic info,
  - academics,
  - skills,
  - social links,
  - privacy level.
- Project board APIs and project creation.
- Project applications.
- Bookmark toggle endpoint.
- Notification listing and mark-as-read actions.
- Match generation and skill-detail persistence when creating projects.

Partially implemented or evolving:
- strict campus-domain allowlist policy (currently permissive in auth callback),
- schema drift resilience for legacy DB instances,
- expanded moderation/verification/recommendation layers.

## 3. Tech Stack

Frontend:
- Next.js 16 (App Router, Turbopack in dev)
- React 19
- Tailwind CSS 4
- Framer Motion
- Lucide React

Backend:
- Next.js Route Handlers (`src/app/api/*`)
- NextAuth (`next-auth`)
- Prisma ORM
- PostgreSQL (configured for Neon)

Language and tooling:
- TypeScript
- ESLint 9
- Prisma CLI + Prisma Client

Package manager used in repo:
- npm (lockfile present)

## 4. Architecture

High-level runtime architecture:

1. Browser client renders App Router pages.
2. Authenticated pages call route handlers under `/api`.
3. Route handlers validate session via `getServerSession(authOptions)`.
4. Prisma client accesses PostgreSQL.
5. Matching logic executes server-side (`src/lib/matching.ts`) during project creation.

Important architectural note:
- This codebase currently uses JWT session strategy for NextAuth.
- Auth callback was hardened to reduce coupling to strict adapter table availability during local/dev schema mismatch scenarios.

## 5. Route Map

Public routes:
- `/` Landing page
- `/auth/login` Sign-in page
- `/auth/onboarding` Onboarding wizard

Authenticated app routes:
- `/app` Dashboard
- `/app/bookmarks`
- `/app/matches`
- `/app/profile`
- `/app/profile/[userId]`
- `/app/projects`
- `/app/projects/new`
- `/app/projects/[projectId]`
- `/app/settings`

Auth route:
- `/api/auth/[...nextauth]`

## 6. API Reference

All routes are Next.js Route Handlers.

### 6.1 `POST /api/applications`

Purpose:
- Apply to a project as the current user.

Body:
```json
{
  "projectId": "string",
  "message": "string (optional)"
}
```

Behavior:
- Requires authenticated session.
- Verifies project exists.
- Prevents duplicate application for same `(projectId, userId)`.
- Creates notification for project owner.

Responses:
- `200` application payload
- `400` missing projectId or duplicate apply
- `401` unauthorized
- `404` project not found
- `500` server error

### 6.2 `POST /api/bookmarks`

Purpose:
- Toggle bookmark for current user.

Body:
```json
{
  "targetId": "string",
  "targetType": "USER | PROJECT"
}
```

Behavior:
- If existing bookmark found, deletes it and returns unbookmarked.
- Otherwise creates bookmark and returns bookmarked.

Responses:
- `200` `{ "bookmarked": true|false }`
- `400` invalid payload
- `401` unauthorized
- `500` server error

### 6.3 `GET /api/notifications`

Purpose:
- Get latest notifications for current user.

Behavior:
- Returns up to 20 notifications ordered by `createdAt desc`.

Responses:
- `200` notifications array
- `401` unauthorized
- `500` server error

### 6.4 `PUT /api/notifications`

Purpose:
- Mark one notification as read, or mark all as read.

Body options:
```json
{ "markAllRead": true }
```

or

```json
{ "id": "notification-id" }
```

Responses:
- `200` `{ "success": true }`
- `400` when neither `id` nor `markAllRead` is valid
- `401` unauthorized
- `500` server error

### 6.5 `GET /api/projects`

Purpose:
- Fetch project list for authenticated users.

Query params currently read:
- `department` (reserved for future filtering)
- `semester` (reserved for future filtering)
- `status` (currently ignored in active filter line)

Behavior:
- Currently defaults to open projects (`status: OPEN`).
- Includes owner profile subset, required skills, and applicant count.

Responses:
- `200` project list
- `401` unauthorized
- `500` server error

### 6.6 `POST /api/projects`

Purpose:
- Create project post and trigger matching.

Body:
```json
{
  "title": "string",
  "description": "string",
  "requiredSkills": [
    { "name": "string", "weight": 1 }
  ]
}
```

Behavior:
- Creates project owned by current user.
- Persists required skills.
- Finds candidate users and computes matching score.
- Creates `Match` and `MatchSkillDetail` records for score threshold.
- Creates match notification for each matched user.

Responses:
- `200` created project
- `400` missing required fields
- `401` unauthorized
- `500` server error

### 6.7 `PUT /api/users/me`

Purpose:
- Update onboarding/profile state for current user.

Body:
```json
{
  "bio": "string",
  "department": "enum",
  "semester": "enum",
  "skills": [{ "name": "string", "level": 1, "category": "string" }],
  "socialLinks": [{ "platform": "enum", "url": "string", "isVisible": true }],
  "privacyLevel": "PUBLIC | CAMPUS_ONLY | PRIVATE"
}
```

Behavior:
- Calculates profile completeness from core fields.
- Performs best-effort user update variant fallback for legacy DB schemas.
- Replaces skills/social links when corresponding tables are available.
- Gracefully skips optional writes when table/column mismatch occurs.

Responses:
- `200` `{ "success": true, "user": ... }`
- `401` unauthorized
- `500` server error

## 7. Data Model

The Prisma schema defines:
- `User`
- `Account`
- `Session`
- `VerificationToken`
- `Project`
- `RequiredSkill`
- `ProjectApplicant`
- `Match`
- `MatchSkillDetail`
- `Bookmark`
- `Notification`
- `UserSkill`
- `UserInterest`
- `SocialLink`

Key enums:
- `Department`
- `Semester`
- `PrivacyLevel`
- `ProjectStatus`
- `ApplicantStatus`
- `MatchStatus`
- `BookmarkType`
- `SocialPlatform`

Schema source:
- `prisma/schema.prisma`

## 8. Local Setup

### 8.1 Prerequisites

- Node.js 20+ recommended
- npm 10+
- PostgreSQL database (Neon or local)
- Google OAuth credentials

### 8.2 Installation

```bash
git clone https://github.com/RyanKeshary/MergeMe.git
cd MergeMe
npm install
```

### 8.3 Environment

Create `.env` in project root with required variables (see section 9).

### 8.4 Prisma Client

`postinstall` already runs `prisma generate`, but you can run manually:

```bash
npx prisma generate
```

### 8.5 Run development server

```bash
npm run dev
```

Open:
- `http://localhost:3000`

## 9. Environment Variables

Required for local auth + DB:

```env
DATABASE_URL="postgresql://<user>:<password>@<host>/<db>?sslmode=require"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="replace-with-strong-random-secret"
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
```

Variable details:
- `DATABASE_URL`: Prisma/Postgres connection string.
- `NEXTAUTH_URL`: canonical base URL for NextAuth callbacks.
- `NEXTAUTH_SECRET`: signs/encrypts auth tokens.
- `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`: OAuth app credentials.

## 10. Auth and Session Behavior

Authentication:
- Provider: Google OAuth.
- Sign-in page override: `/auth/login`.
- New-user page: `/auth/onboarding`.

Session strategy:
- JWT strategy in current implementation.

Current behavior details:
- Auth callback is intentionally tolerant to schema drift scenarios.
- Session object includes custom user fields:
  - `id`
  - `isProfileComplete`
  - `isFoundingMember`

Middleware:
- `middleware.ts` protects `/app/:path*` and redirects unauthenticated users to login.

## 11. Database and Prisma Workflows

### 11.1 For a clean local database

Use migration-based setup:

```bash
npx prisma migrate dev
npx prisma db seed
```

### 11.2 For an existing non-empty database

If `prisma migrate deploy` fails with baseline/non-empty schema error:
- Avoid destructive sync until data impact is understood.
- Prefer creating a proper baseline migration or manually aligning missing objects.

Useful commands:

```bash
npx prisma migrate deploy
npx prisma migrate status
npx prisma studio
```

### 11.3 Common mismatch symptoms

- OAuth callback loops with `error=Callback`.
- Prisma errors like:
  - table does not exist (`P2021`)
  - column does not exist (`P2022`)

When that happens:
- align DB schema to `prisma/schema.prisma`,
- or use temporary compatibility mode in API/auth code while migrating data.

## 12. Scripts

From `package.json`:

- `npm run dev` -> starts Next.js development server.
- `npm run build` -> production build.
- `npm run start` -> start production server.
- `npm run lint` -> ESLint checks.

Lifecycle:
- `postinstall` runs `prisma generate`.

## 13. Known Issues and Troubleshooting

### 13.1 Sign-in redirects back to login with `error=Callback`

Likely cause:
- OAuth callback failed due to DB schema mismatch with auth data access.

Checks:
1. Verify `.env` values for NextAuth and Google credentials.
2. Inspect server logs for Prisma error code.
3. Ensure required tables/columns exist in connected DB.

### 13.2 Onboarding "Failed to save profile"

Likely cause:
- legacy DB missing current `User` columns or related profile tables.

What current code does:
- API uses best-effort fallback updates.
- Optional relation writes are guarded and skipped if unavailable.

Recommended long-term fix:
- migrate DB to current Prisma schema.

### 13.3 Dashboard crashes after login

Likely cause:
- missing project/application tables in DB.

Current behavior:
- dashboard query path has fallback handling to avoid full-page crash in partial-schema state.

## 14. Development Guidelines

Code organization:
- App Router pages in `src/app`.
- API route handlers in `src/app/api`.
- Shared logic in `src/lib`.
- Typed UI components in `src/components`.
- Prisma schema and migrations in `prisma`.

Quality expectations:
- Type-safe changes first.
- Keep API handlers explicit and session-guarded.
- Prefer additive migrations over destructive schema changes.
- Keep user-facing errors actionable.

## 15. Deployment Notes

Production checklist:
1. Set secure `NEXTAUTH_SECRET`.
2. Configure `NEXTAUTH_URL` to deployed domain.
3. Configure Google OAuth redirect URI to deployed callback URL.
4. Run Prisma migrations on production database.
5. Verify protected routes and auth callbacks.

Suggested host:
- Vercel for Next.js runtime, with managed Postgres/Neon.

---

If you are onboarding this repo for a hackathon sprint, start with:
1. environment setup,
2. schema alignment,
3. auth callback verification,
4. onboarding save test,
5. project create and apply flow.
