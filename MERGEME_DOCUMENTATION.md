# 📘 MergeMe: The Internal Team Finder — Complete Documentation

> **Version:** 2.0.0 | **Last Updated:** February 28, 2026 | **Status:** Pre-Development  
> **Type:** Animated Landing Page + Full-Stack Web Application  
> **Stack:** Next.js 14+ · Prisma ORM · PostgreSQL · NextAuth.js

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Problem Statement](#2-problem-statement)
3. [Solution Overview](#3-solution-overview)
4. [Tech Stack](#4-tech-stack)
5. [Project File Structure](#5-project-file-structure)
6. [Setup & Installation](#6-setup--installation)
7. [Landing Page — Section-by-Section Spec](#7-landing-page)
8. [Core Application Architecture](#8-core-application-architecture)
9. [Database Layer — Prisma Schema & PostgreSQL](#9-database-layer)
10. [Matching Engine — Algorithm & Logic](#10-matching-engine)
11. [Component Reference](#11-component-reference)
12. [Animation System](#12-animation-system)
13. [API & Data Flow](#13-api--data-flow)
14. [Security & Auth](#14-security--auth)
15. [Performance & Optimization](#15-performance--optimization)
16. [Responsive Design](#16-responsive-design)
17. [Deployment Guide](#17-deployment-guide)
18. [Launch Strategy](#18-launch-strategy)
19. [Development Roadmap](#19-development-roadmap)
20. [Research & References](#20-research--references)
21. [Common Pitfalls & Mistakes](#21-common-pitfalls--mistakes)
22. [FAQ](#22-faq)

---

## 1. Executive Summary

**MergeMe** is a campus-only builder directory and "Help Wanted" board — a platform that connects students who want to build projects or enter hackathons with teammates who have complementary tech stacks. The platform prioritizes **strong personal profiles** (skills, roles, social/proof-of-work links, availability) and **fast, trustworthy discovery**, then matches people ↔ projects with a transparent scoring breakdown. The product has two core deliverables:

1. **A high-conversion animated landing page** — built with Next.js 14+ (App Router), Tailwind CSS, and Framer Motion. This is the public-facing marketing page that emotionally sells the product.
2. **A full-stack web application** — powered by Prisma ORM + PostgreSQL (database), NextAuth.js (authentication), and Next.js API Routes (server logic) that handles rich personal profiles (including social links like GitHub, LinkedIn, X, and Portfolio), project postings, filtering, weighted skill-matching, bookmarks, applications, and in-app notifications.

### Core Value Proposition

> _"No good project idea should die just because a student couldn't find the right partner."_

### Key Features at a Glance

| Feature               | Description                                                                                |
| --------------------- | ------------------------------------------------------------------------------------------ |
| **Rich Profiles**     | Students list tech stack with proficiency levels, roles, headline, bio, and interests       |
| **Social Links**      | GitHub, LinkedIn, X, Portfolio links with per-link privacy toggles (show/hide on profile)  |
| **Roles & Availability** | Multi-select roles (Frontend, Backend, ML, etc.), weekly availability hours, "Looking for" status |
| **Help Wanted Board** | Post project needs: "Building a SaaS, need 1 Backend dev and 1 UI/UX designer"             |
| **Smart Filters**     | Search by Semester, Department, Skill, Role, or Availability                               |
| **Weighted Matching** | Algorithm scores compatibility using `Σ(skillMatch × skillLevelWeight)`                    |
| **Applications**      | Apply to projects with an optional note; owners accept/decline                             |
| **Bookmarks**         | Save interesting people and projects for later                                             |
| **Notifications**     | In-app notification feed for applications, matches, and status changes                     |
| **Privacy Controls**  | Profile visibility (Campus / Private) + per-social-link visibility toggle                  |
| **Founding Members**  | First 30 users get exclusive badge and early access                                        |

---

## 2. Problem Statement

### The Exact Problem (verbatim)

> _"Students want to build great projects or enter hackathons, but they can't find a teammate who knows a specific tech stack (e.g., someone knows Frontend but needs a Node.js expert) within the college."_

### Problem Decomposition

| Sub-Problem              | Description                                                        | Gap                                                    |
| ------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------ |
| **Skill Mismatch**       | Teammates know different stacks but can't discover each other      | No discovery platform exists on campus                 |
| **No Student Directory** | Students have skills and interests but nowhere to list them        | Free-text only in existing tools; no standardized tags |
| **No Project Board**     | Students with project ideas have no way to request specific skills | No dedicated "Help Wanted" system                      |
| **No Filter System**     | Can't search by semester, department, or skill combination         | Basic keyword search only in existing tools            |
| **Project Death**        | 73% of student projects die due to team mismatch                   | No matching or notification system                     |

### What Existing Solutions Get Wrong

- **Basic keyword search** — No weighted or complementary matching
- **No standardized skill tags** — Free text input leads to inconsistency
- **No project boards** — Chat exists but no structured "Help Wanted" posts
- **No multi-filter** — Can't combine semester + department + skill
- **No campus authentication** — Open to anyone, not campus-specific
- **No adoption strategy** — Just deploy and hope

---

## 3. Solution Overview

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     USERS (Students)                            │
│                          │                                      │
│    ┌─────────────────────┼─────────────────────┐                │
│    │                     ▼                     │                │
│    │    ┌──────────────────────────┐            │                │
│    │    │   ANIMATED LANDING       │            │                │
│    │    │   (Next.js + Framer)     │            │                │
│    │    │   • Emotional hook       │            │                │
│    │    │   • Problem showcase     │            │                │
│    │    │   • Live demo feel       │            │                │
│    │    │   • Matching visual      │            │                │
│    │    │   • CTA → App           │            │                │
│    │    └──────────┬───────────────┘            │                │
│    │               │ "Join MergeMe"           │                │
│    │               ▼                            │                │
│    │    ┌──────────────────────────┐            │                │
│    │    │   NEXTAUTH.JS            │            │                │
│    │    │   • Google Sign-In       │            │                │
│    │    │   • College email gate   │            │                │
│    │    │   • Prisma session store │            │                │
│    │    └──────────┬───────────────┘            │                │
│    │               ▼                            │                │
│    │    ┌──────────────────────────┐            │                │
│    │    │   CORE APPLICATION       │            │                │
│    │    │                          │            │                │
│    │    │   ┌─────────┐ ┌────────┐│            │                │
│    │    │   │ Profiles │ │ Posts  ││            │                │
│    │    │   │ (CRUD)   │ │ Board  ││            │                │
│    │    │   └────┬─────┘ └───┬────┘│            │                │
│    │    │        │           │     │            │                │
│    │    │        ▼           ▼     │            │                │
│    │    │   ┌─────────────────────┐│            │                │
│    │    │   │   FILTER ENGINE     ││            │                │
│    │    │   │   SQL JOINs + WHERE ││            │                │
│    │    │   └────────┬────────────┘│            │                │
│    │    │            ▼             │            │                │
│    │    │   ┌─────────────────────┐│            │                │
│    │    │   │   MATCHING ENGINE   ││            │                │
│    │    │   │   Prisma aggregation││            │                │
│    │    │   │   API Route trigger ││            │                │
│    │    │   └─────────────────────┘│            │                │
│    │    └──────────────────────────┘            │                │
│    │                                            │                │
│    │    ┌──────────────────────────┐            │                │
│    │    │   POSTGRESQL DATABASE    │            │                │
│    │    │   (via Prisma ORM)       │            │                │
│    │    │   • users table          │            │                │
│    │    │   • skills table         │            │                │
│    │    │   • social_links table   │            │                │
│    │    │   • projects table       │            │                │
│    │    │   • matches table        │            │                │
│    │    │   • bookmarks table      │            │                │
│    │    │   • notifications table  │            │                │
│    │    └──────────────────────────┘            │                │
│    └────────────────────────────────────────────┘                │
└─────────────────────────────────────────────────────────────────┘
```

### User Journey Flow

```
Student lands on page → Scrolls through story → Clicks "Join"
       → Signs in (Google/College email)
       → Creates profile (identity, academic, skills, interests, social links + privacy)
       → Browses "Help Wanted" board / Posts own project
       → Applies filters (sem + dept + skill + role + availability)
       → Sees match scores on profiles
       → Applies to projects / Bookmarks people & projects
       → Gets notified when accepted / new matches found
       → Connects with teammate
       → Builds project 🚀
```

---

## 4. Tech Stack

### Landing Page

| Technology                    | Version          | Purpose                                   |
| ----------------------------- | ---------------- | ----------------------------------------- |
| **Next.js**                   | 14+ (App Router) | React framework with SSR/SSG + API Routes |
| **TypeScript**                | 5.x              | Type safety                               |
| **Tailwind CSS**              | 3.4+             | Utility-first styling                     |
| **Framer Motion**             | 11.x             | Scroll-triggered animations               |
| **Lucide React**              | Latest           | Icon library (GitHub, LinkedIn, etc.)     |
| **Intersection Observer API** | Native           | Section visibility detection              |
| **Lenis**                     | Latest           | Smooth scroll library                     |

### Backend & Database

| Technology             | Version  | Purpose                                                     |
| ---------------------- | -------- | ----------------------------------------------------------- |
| **Prisma ORM**         | 5.x      | Type-safe database client, migrations, seeding              |
| **PostgreSQL**         | 16+      | Relational database — ideal for structured skill/match data |
| **NextAuth.js**        | 4.x      | Authentication (Google OAuth + college email gate)          |
| **Next.js API Routes** | Built-in | Server-side logic (matching, CRUD, notifications)           |
| **Prisma Adapter**     | Latest   | NextAuth.js ↔ Prisma session/user integration               |

### Why Prisma + PostgreSQL over Firebase?

| Aspect              | Firebase Firestore                                    | Prisma + PostgreSQL                                                |
| ------------------- | ----------------------------------------------------- | ------------------------------------------------------------------ |
| **Data Model**      | NoSQL documents (denormalized)                        | Relational tables (normalized)                                     |
| **Filtering**       | Limited compound queries, client-side skill filtering | SQL JOINs + WHERE — filter by semester × dept × skill in one query |
| **Matching Engine** | Full collection scan via Cloud Functions              | SQL aggregations with Prisma — 10x faster scoring                  |
| **Type Safety**     | Manual TypeScript interfaces                          | Auto-generated types from schema                                   |
| **Migrations**      | Manual schema changes                                 | `prisma migrate` — versioned, reversible                           |
| **Cost**            | Pay per read/write (can spike)                        | Free tier on Neon/Supabase; predictable cost                       |
| **Seeding**         | Custom scripts                                        | Built-in `prisma db seed`                                          |
| **Relations**       | Manual denormalization                                | Foreign keys, cascading deletes, referential integrity             |

### Development Tools

| Tool                  | Purpose                                       |
| --------------------- | --------------------------------------------- |
| **VS Code**           | IDE                                           |
| **Prisma Studio**     | Visual database browser (`npx prisma studio`) |
| **Neon / Supabase**   | Free managed PostgreSQL hosting               |
| **Cypress**           | E2E testing                                   |
| **ESLint + Prettier** | Code quality                                  |
| **Vercel**            | Production deployment                         |

---

## 5. Project File Structure

```
mergeme/
├── 📁 prisma/                          # ⭐ Prisma ORM
│   ├── schema.prisma                  # Database schema (models, relations)
│   ├── seed.ts                        # Database seeding script
│   └── 📁 migrations/                 # Auto-generated migration files
│       └── 20260228_init/
│           └── migration.sql
│
├── 📁 public/
│   ├── favicon.ico
│   ├── og-image.png                    # Open Graph social preview
│   ├── 📁 icons/
│   │   ├── react.svg
│   │   ├── nodejs.svg
│   │   ├── python.svg
│   │   ├── postgresql.svg
│   │   ├── java.svg
│   │   └── uiux.svg
│   └── 📁 images/
│       ├── campus-map.png
│       ├── hero-gradient.png
│       └── profile-placeholder.png
│
├── 📁 src/
│   ├── 📁 app/                         # Next.js App Router
│   │   ├── layout.tsx                  # Root layout (fonts, metadata, providers)
│   │   ├── page.tsx                    # Landing page (animated sections)
│   │   ├── globals.css                 # Global styles + Tailwind directives
│   │   ├── 📁 api/                     # ⭐ Next.js API Routes (replaces Cloud Functions)
│   │   │   ├── 📁 auth/
│   │   │   │   └── 📁 [...nextauth]/
│   │   │   │       └── route.ts        # NextAuth.js handler
│   │   │   ├── 📁 users/
│   │   │   │   ├── route.ts            # GET (list/filter), POST (create)
│   │   │   │   ├── 📁 me/
│   │   │   │   │   └── route.ts        # PUT (update own profile + socials + privacy)
│   │   │   │   └── 📁 [userId]/
│   │   │   │       └── route.ts        # GET, PUT, DELETE single user
│   │   │   ├── 📁 projects/
│   │   │   │   ├── route.ts            # GET (list/filter), POST (create → triggers matching)
│   │   │   │   └── 📁 [projectId]/
│   │   │   │       ├── route.ts        # GET, PUT, DELETE single project
│   │   │   │       └── 📁 apply/
│   │   │   │           └── route.ts    # POST (apply to project)
│   │   │   ├── 📁 applications/
│   │   │   │   └── 📁 [applicationId]/
│   │   │   │       └── route.ts        # PUT (accept/decline)
│   │   │   ├── 📁 matches/
│   │   │   │   ├── route.ts            # GET matches for current user
│   │   │   │   └── 📁 [matchId]/
│   │   │   │       └── route.ts        # PUT (accept/decline match)
│   │   │   ├── 📁 bookmarks/
│   │   │   │   └── route.ts            # POST (create), DELETE (remove), GET (list)
│   │   │   └── 📁 notifications/
│   │   │       └── route.ts            # GET (list), POST (mark read)
│   │   ├── 📁 app/                     # Authenticated app pages
│   │   │   ├── layout.tsx              # App layout (sidebar, nav)
│   │   │   ├── page.tsx                # Dashboard
│   │   │   ├── 📁 profile/
│   │   │   │   ├── page.tsx            # View/edit profile
│   │   │   │   └── 📁 [userId]/
│   │   │   │       └── page.tsx        # Public profile view
│   │   │   ├── 📁 projects/
│   │   │   │   ├── page.tsx            # "Help Wanted" board
│   │   │   │   ├── 📁 new/
│   │   │   │   │   └── page.tsx        # Create new project post
│   │   │   │   └── 📁 [projectId]/
│   │   │   │       └── page.tsx        # Project detail
│   │   │   ├── 📁 matches/
│   │   │   │   └── page.tsx            # Match results
│   │   │   ├── 📁 bookmarks/
│   │   │   │   └── page.tsx            # Saved people & projects
│   │   │   └── 📁 settings/
│   │   │       └── page.tsx            # Account settings
│   │   └── 📁 auth/
│   │       ├── 📁 login/
│   │       │   └── page.tsx            # Login page
│   │       └── 📁 onboarding/
│   │           └── page.tsx            # First-time profile setup
│   │
│   ├── 📁 components/
│   │   ├── 📁 landing/                 # Landing page sections
│   │   │   ├── HeroSection.tsx
│   │   │   ├── ProblemSection.tsx
│   │   │   ├── FeaturesSection.tsx
│   │   │   ├── MatchingShowcase.tsx
│   │   │   ├── FinalCTA.tsx
│   │   │   ├── FloatingTags.tsx
│   │   │   ├── ProfileCard.tsx
│   │   │   ├── StatsCounter.tsx
│   │   │   └── FormulaDisplay.tsx
│   │   │
│   │   ├── 📁 app/                     # Application components
│   │   │   ├── Sidebar.tsx
│   │   │   ├── Navbar.tsx
│   │   │   ├── ProfileForm.tsx
│   │   │   ├── ProfileCompleteness.tsx  # Profile completeness meter (%)
│   │   │   ├── SocialLinksEditor.tsx    # Add/edit/toggle social links
│   │   │   ├── ProjectCard.tsx
│   │   │   ├── ProjectForm.tsx
│   │   │   ├── FilterBar.tsx
│   │   │   ├── MatchCard.tsx
│   │   │   ├── ApplicationCard.tsx      # Application status card
│   │   │   ├── BookmarkButton.tsx       # Save/unsave people + projects
│   │   │   ├── NotificationList.tsx     # In-app notification feed
│   │   │   ├── SkillSelector.tsx
│   │   │   └── FoundingBadge.tsx
│   │   │
│   │   └── 📁 ui/                      # Shared UI primitives
│   │       ├── Button.tsx
│   │       ├── Input.tsx
│   │       ├── Card.tsx
│   │       ├── Badge.tsx
│   │       ├── Modal.tsx
│   │       ├── Dropdown.tsx
│   │       ├── Toast.tsx
│   │       └── Loader.tsx
│   │
│   ├── 📁 lib/
│   │   ├── prisma.ts                   # ⭐ Prisma client singleton
│   │   ├── auth.ts                     # ⭐ NextAuth.js config + Prisma adapter
│   │   ├── matching.ts                 # Match scoring algorithm (uses Prisma queries)
│   │   ├── constants.ts                # Skills list, departments, semesters
│   │   └── utils.ts                    # General utilities
│   │
│   ├── 📁 hooks/
│   │   ├── useSession.ts               # ⭐ NextAuth.js session hook
│   │   ├── useProfile.ts               # User profile hook (fetches from API)
│   │   ├── useProjects.ts              # Projects CRUD hook
│   │   ├── useMatches.ts               # Match results hook
│   │   ├── useBookmarks.ts             # Bookmarks CRUD hook
│   │   ├── useNotifications.ts         # Notifications hook (unread count)
│   │   ├── useApplications.ts          # Applications hook (sent + received)
│   │   └── useScrollAnimation.ts       # Scroll + intersection observer
│   │
│   ├── 📁 context/
│   │   └── SessionProvider.tsx         # ⭐ NextAuth.js session provider
│   │
│   └── 📁 styles/
│       └── animations.ts              # Framer Motion animation variants
│
├── 📁 cypress/                         # E2E tests
│   ├── 📁 e2e/
│   │   ├── landing.cy.ts
│   │   ├── auth.cy.ts
│   │   ├── profile.cy.ts
│   │   └── matching.cy.ts
│   └── 📁 fixtures/
│       └── testUsers.json
│
├── .env.local                          # ⭐ DATABASE_URL + auth secrets (NEVER commit)
├── .env.example                        # Template for env vars
├── .gitignore
├── .eslintrc.json
├── .prettierrc
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
├── package.json
├── postcss.config.js
└── README.md
```

---

## 6. Setup & Installation

### Prerequisites

- **Node.js** 18+ 
- **npm** 9+ or **yarn** 1.22+
- **Git**
- A **PostgreSQL database** (local install OR free cloud: [Neon](https://neon.tech) / [Supabase](https://supabase.com))

### Step 1: Create the Next.js Project

```bash
npx -y create-next-app@latest mergeme --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm
cd mergeme
```

### Step 2: Install Dependencies

```bash
# Animation & scroll
npm install framer-motion @studio-freight/lenis

# ⭐ Prisma ORM + PostgreSQL
npm install @prisma/client
npm install -D prisma

# ⭐ NextAuth.js + Prisma Adapter
npm install next-auth @next-auth/prisma-adapter

# Dev dependencies
npm install -D @types/node @types/react cypress ts-node
```

### Step 3: Initialize Prisma

```bash
# Initialize Prisma with PostgreSQL
npx prisma init --datasource-provider postgresql

# This creates:
#   prisma/schema.prisma    → Define your models here
#   .env                    → DATABASE_URL placeholder
```

### Step 4: Environment Variables

Create `.env.local`:

```env
# ⭐ PostgreSQL connection string
# Local: postgresql://user:password@localhost:5432/mergeme
# Neon:  postgresql://user:password@ep-xxx.us-east-2.aws.neon.tech/mergeme?sslmode=require
DATABASE_URL="postgresql://user:password@localhost:5432/mergeme"

# ⭐ NextAuth.js
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-random-secret-key-here  # Generate: openssl rand -base64 32

# Google OAuth (from Google Cloud Console)
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
```

### Step 5: Set Up Database Schema & Migrate

```bash
# After defining models in prisma/schema.prisma:
npx prisma migrate dev --name init
# This creates the database tables and generates Prisma Client

# Seed the database with sample data
npx prisma db seed

# Open Prisma Studio to visually browse your database
npx prisma studio
# Opens at http://localhost:5555
```

### Step 6: Run Development Server

```bash
npm run dev
# Opens at http://localhost:3000
```

### Step 7: Prisma Client Singleton

Create `src/lib/prisma.ts`:

```typescript
// src/lib/prisma.ts
import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

export default prisma;
```

> **Why a singleton?** Next.js hot-reloads in development, which would create multiple Prisma Client instances. The singleton pattern prevents this.

---

## 7. Landing Page

> **Goal:** A 5-section, scroll-driven narrative that emotionally sells MergeMe and converts visitors into sign-ups.

### Design System

| Token                   | Value                                    |
| ----------------------- | ---------------------------------------- |
| **Background gradient** | `#0a0a0a → #1a1a2e`                      |
| **Primary neon**        | `#00ff9d` (green)                        |
| **Secondary neon**      | `#ff00ff` (magenta)                      |
| **Text primary**        | `#ffffff`                                |
| **Text muted**          | `#a0a0b0`                                |
| **Card bg**             | `bg-gradient-to-br from-white/[0.07] to-white/[0.02]` + `backdrop-blur-xl` + `shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]` |
| **Font**                | Inter / Outfit from Google Fonts         |
| **Border radius**       | `12px` cards, `8px` buttons              |
| **Card hover glow**     | `box-shadow: 0 20px 60px rgba(0,255,157,0.15)` + border `rgba(0,255,157,0.3)` |
| **CTA glow**            | Infinite pulse: `0 0 20px` → `0 0 60px` rgba(0,255,157) |
| **Text glow (hero)**    | `text-shadow: 0 0 40px rgba(0,255,157,0.3), 0 0 80px rgba(0,255,157,0.15)` |
| **Noise overlay**       | SVG grain at 3% opacity, `mix-blend-mode: overlay` |
| **Gradient mesh**       | 3-4 blurry blobs (600px, blur-120px, opacity-20), drifting slowly |
| **Aurora (hero)**       | 2 rotating gradient divs, neon green + magenta, ~10% opacity |
| **Cursor glow**         | 400px radial gradient follows cursor with spring lag (desktop only) |
| **Particle field**      | 30-50 drifting dots (2-4px), random opacity, random duration |

### Section 1 — Emotional Hook (HeroSection.tsx)

**Layout:** Full-screen (`100vh`), centered content, dark gradient background. Render animated gradient mesh blobs behind everything (see Section 12.1). Render particle field (30–50 drifting dots). Render aurora/northern-lights effect behind heading text. Add cursor-follow glow (desktop only).

**Animations:**

1. Heading uses `characterReveal` variant — text splits into individual characters that cascade in with `staggerChildren: 0.03`. Each character does `opacity: 0→1, y: 20→0`. Creates a dramatic wave-reveal:
   - Line 1: _"Your best idea never failed."_ (delay: 0s)
   - Line 2: _"It just couldn't find the right teammate."_ (delay: 0.8s)
2. Subtitle uses `wordReveal` — each word fades in + de-blurs (`blur(4px)→blur(0px)`) sequentially at 1.5s delay.
3. CTA button glows with `glowPulse` (infinite pulsing box-shadow, 0→60px intensity). On hover: `buttonHoverGlow` (scale 1.05 + glow intensifies). On click: `successRipple` + smooth-scroll to Section 3.
4. Floating skill tags (React, Node.js, Python, Firebase, Figma, TypeScript, PostgreSQL, Docker) orbit using `orbitFloat(index)`. On hover: `tagHover` (scale 1.1 + subtle glow). 2–3 random tags pulse with `breathingGlow`.
5. Apply neon green text-shadow glow to heading: `text-shadow: 0 0 40px rgba(0,255,157,0.3), 0 0 80px rgba(0,255,157,0.15)`.

**Code Pattern:**

```tsx
<motion.h1
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, delay: 0 }}
>
  Your best idea never failed.
</motion.h1>
```

**Mobile:** Stack text, reduce font size, tags orbit slower or become a horizontal scroll strip.

---

### Section 2 — The Campus Problem (ProblemSection.tsx)

**Layout:** Split-screen, `min-h-screen`, `py-24`. All animations triggered with `whileInView={{ once: true }}`.

**Animations:**

1. **Left panel:** Frontend student card slides in with `slideInLeft` variant.
2. **Right panel:** Backend student card slides in with `slideInRight` variant.
3. Red **"✕"** fades in between them with `scaleInBounce` (spring overshoot), symbolizing disconnection.
4. Text reveals with `fadeInUp`: _"Same campus. Same ambition. No connection."_
5. Stats counter row: Numbers animate with `countUp` (0→73, 0→0, 0→100+) when in view. Stat boxes use `scaleIn` with staggered delays. Boxes use glassmorphism + `cardHover`.

**Intersection Observer Usage:**

```tsx
const ref = useRef(null);
const isInView = useInView(ref, { once: true, margin: "-100px" });
```

**Mobile:** Stack vertically (frontend icon on top, backend below), red X between them.

---

### Section 3 — Features Showcase (FeaturesSection.tsx)

**Layout:** `min-h-screen`, `py-24`. Background slightly lighter dark (`#1a1a2e`).

**Content & Animations:**

1. Section heading — `fadeInUp`.
2. 4 feature cards in `staggerContainer` + `scaleIn` with stagger. Each card uses glassmorphism depth layers + `cardHover`:
   - **"Skill Profiles"** — user/profile icon. Mini mockup of profile card with skill tags inside.
   - **"Help Wanted Board"** — megaphone icon.
   - **"Smart Filters"** — filter icon.
   - **"Weighted Matching"** — brain/algorithm icon.
3. Below grid: Two mock ProfileCard components connected by an animated neon green SVG line. Line uses `lineDrawSVG` (pathLength 0→1 over 1.5s). "92% Match" badge at midpoint does `scaleInBounce` after line finishes, then loops with `glowPulseSubtle`.
4. Profile cards:
   - **Card 1:** Priya Sharma — Sem 5 CSE — React (Lvl 3), Tailwind (Lvl 4) — `🏅 Founding Member` badge (gold `glowPulseSubtle`).
   - **Card 2:** Arjun Rao — Sem 3 IT — Node.js (Lvl 4), PostgreSQL (Lvl 3) — `🏅 Founding Member` badge.
5. Connection lines are SVG `<path>` elements with animated `pathLength` via Framer Motion.

---

### Section 4 — Matching Engine Visual (MatchingShowcase.tsx)

**Layout:** `min-h-screen`, `py-24`.

**Animations:**

1. Section heading — `fadeInUp`.
2. Subheading — `wordReveal` (each word fades in + de-blurs).
3. **FormulaDisplay:** Animated step-by-step visualization. Formula types in with typewriter effect. Each step slides in with `slideInLeft` + stagger. Style as code-block rows with monospace font, dark bg, left neon green border.
4. Live example steps appear sequentially:
   ```
   Step 1: Node.js  → match! → 4 × 3 = 12  ✓  (neon green highlight)
   Step 2: Firebase → match! → 3 × 2 = 6   ✓  (neon green highlight)
   Step 3: Total = 18/25 = 72%
   Step 4: → Good Match ⚡ (scaleInBounce + scoreReveal count-up + glow)
   ```
5. Match quality legend at bottom — 5 tier badges with corresponding colors, `staggerContainer` entrance.

---

### Section 5 — Final CTA (FinalCTA.tsx)

**Layout:** `min-h-[80vh]`, centered content, dark background.

**Content & Animations:**

- Heading: **"Stop waiting. Start building."** — `fadeInUp`.
- Subtext: _"Join MergeMe and find your perfect project teammate today."_ — `text-muted`, `fadeInUp` with delay.
- CTA Button: **"Join MergeMe as Founding Member →"** — neon green, `glowPulse` infinite, `buttonHoverGlow` on hover. Links to `/auth/login`.
- Trust bar: 3 items with `staggerItem` entrance. _"🔒 College email only"_ • _"⚡ Prisma + PostgreSQL powered"_ • _"🏅 First 30 users get Founding Member badge"_.
- Footer: `linkHover` animation on all links.

---

## 8. Core Application Architecture

### Data Flow Diagram

```
┌─────────┐     ┌──────────┐     ┌───────────┐     ┌──────────┐
│  User    │────▶│ NextAuth │────▶│  Prisma   │────▶│ Matching │
│  Action  │     │  Session │     │   CRUD    │     │  Engine  │
└─────────┘     └──────────┘     └───────────┘     └──────────┘
                                       │                  │
                                       ▼                  ▼
                                 ┌───────────┐     ┌──────────┐
                                 │   UI      │◀────│  Results │
                                 │  Update   │     │  + Score │
                                 └───────────┘     └──────────┘
```

### Core Pages & Their Responsibilities

| Page           | Route                    | Purpose                                         |
| -------------- | ------------------------ | ------------------------------------------------ |
| Landing        | `/`                      | Animated conversion landing page                 |
| Login          | `/auth/login`            | NextAuth.js (Google + email gate)                |
| Onboarding     | `/auth/onboarding`       | First-time 5-step profile creation               |
| Dashboard      | `/app`                   | Overview: matches, applications, notifications   |
| Profile        | `/app/profile`           | View/edit your profile, socials, privacy         |
| Public Profile | `/app/profile/[userId]`  | Read-only view of another user's campus profile  |
| Help Wanted    | `/app/projects`          | Browse project postings                          |
| New Project    | `/app/projects/new`      | Create "Help Wanted" post with desired roles     |
| Project Detail | `/app/projects/[id]`     | Full project view + apply + applicant management |
| Matches        | `/app/matches`           | View all match results                           |
| Bookmarks      | `/app/bookmarks`         | Saved people and projects                        |
| Settings       | `/app/settings`          | Profile visibility, social link privacy, account deletion |

### Detailed Page Specifications

#### Login (`/auth/login`)
- Centered glassmorphism card (`max-w-md mx-auto p-8 md:p-10`) on a dark gradient background.
- Logo: "Merge" in Outfit font (white) + green dot separator + "Me" in Outfit font (neon green).
- Tagline below logo: "Find your perfect project partner" (`text-muted text-sm mt-2`).
- Google Sign-In button: white Google "G" inline SVG (20×20px) + "Continue with Google" text. Tailwind: `rounded-lg px-6 py-3 text-base font-medium w-full bg-white text-black hover:bg-gray-100`.
- Footer note: "Only `@college.edu` emails allowed" (`text-xs text-muted mt-4 text-center`).
- **Error handling:** If a non-college email attempts to sign in, NextAuth redirects to `/auth/login?error=AccessDenied`. The page reads this query param and displays a red error banner: "Only college email addresses are allowed. Please use your @college.edu email." Banner auto-dismisses after 8 seconds.

#### Onboarding (`/auth/onboarding`)
5-step wizard with animated step transitions (`pageSlideIn` between steps). Progress indicator at top: step circles (1–5) connected by lines, filled neon green for completed, ring outline for current, muted for upcoming.

- **Step 1 — Identity:** Name (max 50 chars, `placeholder="Your full name"`), Headline (max 80 chars, `placeholder="e.g., Full-stack dev who loves hackathons"`), Bio textarea (max 300 chars, 3 rows, `placeholder="Tell others about yourself, your goals, and what excites you..."`). All inputs show live character counters (`{current}/{max}`, turns red at 90%+ usage).
- **Step 2 — Academic:** Department dropdown (from DEPARTMENTS constant), Semester dropdown (1–8), Availability slider (0–40 hours/week, default 10, step 5, show current value label).
- **Step 3 — Skills & Roles:** Roles as toggle pill buttons (max 3 selections, visual disabled state when at limit). Skills via SkillSelector component (max 15 skills, grouped by category with collapsible headers, debounced search 200ms, level slider 1–5 per skill: 1=Beginner, 2=Intermediate, 3=Advanced, 4=Proficient, 5=Expert).
- **Step 4 — Interests:** Multi-select from INTEREST_TAGS (max 10, same toggle pill styling). Minimum 1 interest required. Layout: `flex-wrap gap-2`.
- **Step 5 — Social Links & Preview:** Add social links: GitHub, LinkedIn, X/Twitter, Portfolio, Other (using Lucide React icons: `Github`, `Linkedin`, `Twitter`, `Globe`, `Link`). Each link has a URL input + visibility toggle (Lucide `Eye`/`EyeOff`). Preview card below: 64px avatar (from Google OAuth), name, headline, department+semester badge, role pills, skill pills with level dots (●●●○○), social link icons. Submit validates all required fields (inline red error messages). On success: "Welcome to MergeMe!" overlay (2.5s display, then auto-redirect to dashboard).

#### Dashboard (`/app`)
- **Header row:** Google OAuth avatar (48px, `next/image`, `rounded-full`), "Welcome back, {firstName}" greeting, profile completeness bar (see formula below).
- **Stats row:** `grid-cols-2 md:grid-cols-4 gap-4`. Four stat cards: Total Matches (Lucide `Users` icon), Active Projects (Lucide `FolderOpen`), Pending Applications (Lucide `Send`), Bookmarks (Lucide `Bookmark`). Each card: glassmorphism background, icon + number (animated `numberCountUp`) + label.
- **Recommended Projects:** Algorithm: OPEN projects user hasn't applied to, ordered by overlap count of required skills with user's skills (descending). Show top 5. Empty state: "No recommended projects yet. Browse the Help Wanted board to discover opportunities."
- **Recent Matches:** Latest 5 matches. Empty state: "No matches yet. Create a project or apply to one to get matched."
- **Recent Notifications:** Latest 5 unread. Empty state: "You're all caught up! No new notifications."
- Section dividers: thin `border-white/5` horizontal lines between sections.

#### Profile Completeness Formula

The `ProfileCompleteness` component calculates a percentage based on these fields:

| Field             | Weight |
| ----------------- | ------ |
| Name              | 10%    |
| Headline          | 10%    |
| Bio               | 10%    |
| Department        | 10%    |
| Semester          | 5%     |
| ≥1 Role selected  | 10%    |
| ≥1 Skill added    | 15%    |
| ≥1 Interest added | 10%    |
| ≥1 Social link    | 10%    |
| Avatar present    | 10%    |
| **Total**         | **100%** |

Display: neon green progress bar (`progressBarFill` animation with glow). Below 50%: show contextual hint for next incomplete step (e.g., "Add your skills to improve your matches").

#### Profile (`/app/profile`)
- **View mode:** Avatar (96px, `rounded-full`, `border-2 border-white/10`, fallback initials if no image). Name (`text-2xl font-bold`), Headline (`text-lg text-muted`), Bio (`text-sm text-white/70 max-w-2xl`). Info badges row: department badge, semester badge, role pills, availability badge. Social links as Lucide icons (24px, `<a target="_blank">`). Skills as pills with filled/empty dot level indicators (● = filled neon green, ○ = empty muted). Interests as simpler pills without dots.
- **Edit mode:** "Edit Profile" button toggles to render `ProfileForm` inline with `AnimatePresence` + `pageSlideIn` transition. Cancel returns to view mode.
- Bookmark button only appears when viewing OTHER users' profiles (Public Profile).

#### Public Profile (`/app/profile/[userId]`)
- Read-only view of another user's profile (same layout as the view mode of Profile page).
- `BookmarkButton` positioned top-right of the profile card.
- Match Compatibility score: client-side calculation of skill intersection between the viewer and the displayed user (e.g., "78% match — 7 shared skills"). Shows only if the viewer is logged in.
- **Private profile:** If user's `profileVisibility` is PRIVATE, display an empty state: Lucide `Lock` icon (48px), heading "This profile is private", subtext "This user has chosen to hide their profile from other students."

#### Help Wanted Board (`/app/projects`)
- FilterBar at top with dropdowns for Department, Semester, Skills, Roles, Availability.
- Project cards in a responsive grid (`grid-cols-1 md:grid-cols-2 xl:grid-cols-3`).
- Floating Action Button (FAB) for "Create Project": mobile → 56px circle with "+" icon only (bottom-right, `fixed bottom-6 right-6`); desktop → expanded button with text "Post Project" + Lucide `Plus` icon.
- **Pagination:** Cursor-based "Load More" button at bottom (not page numbers). Skeleton card placeholders while loading. End-of-list text: "You've seen all projects."

#### Bookmarks (`/app/bookmarks`)
- Two tab buttons at top: "People" and "Projects" (toggle pills with underline indicator using Framer Motion `layoutId` for smooth slide animation). Active tab: neon green underline + white text. Inactive: muted text.
- **People tab:** Grid of bookmarked user cards (`grid-cols-1 md:grid-cols-2 gap-4`). Each card shows avatar (48px), name, headline, top 3 skill pills. Click navigates to `/app/profile/[userId]`. Unbookmark button (filled → outlined toggle) top-right. Empty state: "You haven't bookmarked anyone yet."
- **Projects tab:** Grid of bookmarked projects using same `ProjectCard` component. Unbookmark button on each. Empty state: "No saved projects."
- Removing a bookmark animates card exit (scale 1→0.8, opacity 1→0) with `layout` reflow for remaining cards.

#### Settings (`/app/settings`)
Five sections in a single-column layout (`max-w-2xl mx-auto`):

1. **Profile Visibility:** Two radio cards — "Campus" (default, "Your profile is visible to all campus members") and "Private" ("Only you can see your profile"). Updates `profileVisibility` enum via PUT `/api/users/me`.
2. **Social Link Privacy:** Per-link toggle switches to show/hide each social link. Same PUT endpoint.
3. **Email:** Read-only display of the user's college email address.
4. **Danger Zone:** Red-bordered card. "Delete Account" button opens a confirmation Modal with warning text: "This action is permanent. All your data, projects, applications, and matches will be deleted." Confirm triggers DELETE `/api/users/me` → signs out → redirects to landing page.
5. **About:** App version, link to documentation, credits.

---

## 9. Database Layer

### Prisma Schema (`prisma/schema.prisma`)

> **The schema is the single source of truth.** Prisma auto-generates TypeScript types, database migrations, and the query client from this file.

```prisma
// prisma/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// ─── NextAuth.js Required Models ───────────────────────────────

model Account {
  id                String  @id @default(cuid())
  userId            String
  type              String
  provider          String
  providerAccountId String
  refresh_token     String? @db.Text
  access_token      String? @db.Text
  expires_at        Int?
  token_type        String?
  scope             String?
  id_token          String? @db.Text
  session_state     String?
  user              User    @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@unique([provider, providerAccountId])
}

model Session {
  id           String   @id @default(cuid())
  sessionToken String   @unique
  userId       String
  expires      DateTime
  user         User     @relation(fields: [userId], references: [id], onDelete: Cascade)
}

model VerificationToken {
  identifier String
  token      String   @unique
  expires    DateTime

  @@unique([identifier, token])
}

// ─── Core Application Models ───────────────────────────────────

model User {
  id                String             @id @default(cuid())
  name              String?
  email             String             @unique
  emailVerified     DateTime?
  image             String?
  headline          String?                          // e.g., "Full-stack dev • Sem 5 CSE"
  semester          Int?                             // 1-8
  department        String?                          // "CSE" | "IT" | "ECE" | ...
  bio               String?            @db.Text
  roles             String[]                         // Multi-select: Frontend, Backend, Full-stack, UI/UX, Mobile, ML, DevOps, PM
  availabilityHours Int?                             // Hours per week available
  lookingFor        LookingFor?                      // TEAMMATES | PROJECTS | BOTH
  profileVisibility ProfileVisibility  @default(CAMPUS)  // CAMPUS | PRIVATE
  isFoundingMember  Boolean            @default(false)
  isProfileComplete Boolean            @default(false)
  lastActiveAt      DateTime?                        // Updated on login / key actions
  createdAt         DateTime           @default(now())
  updatedAt         DateTime           @updatedAt

  // Relations
  accounts          Account[]
  sessions          Session[]
  skills            UserSkill[]                      // ⭐ Normalized skills (not embedded array)
  interests         UserInterest[]
  socialLinks       SocialLink[]                     // ⭐ Proof-of-work / social profiles
  projects          Project[]                        // Projects created by this user
  matches           Match[]                          // Match results for this user
  applications      ProjectApplicant[]               // Applications sent by this user
  bookmarks         Bookmark[]                       // Saved people and projects
  notifications     Notification[]                   // In-app notifications

  @@index([semester, department])                     // Composite index for filtering
}

enum LookingFor {
  TEAMMATES
  PROJECTS
  BOTH
}

enum ProfileVisibility {
  CAMPUS
  PRIVATE
}

model UserSkill {
  id      String @id @default(cuid())
  userId  String
  name    String                             // "React", "Node.js", etc.
  level   Int                                // 1-5 proficiency
  user    User   @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@unique([userId, name])                   // One entry per skill per user
  @@index([name])                            // Fast skill lookups
}

model UserInterest {
  id      String @id @default(cuid())
  userId  String
  name    String                             // "AI", "SaaS", "Hackathons"
  user    User   @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@unique([userId, name])
}

// ⭐ NEW: Proof-of-work / social profile links
model SocialLink {
  id        String         @id @default(cuid())
  userId    String
  platform  SocialPlatform                   // GITHUB | LINKEDIN | X | PORTFOLIO | OTHER
  url       String
  isVisible Boolean        @default(true)    // Per-link privacy toggle
  user      User           @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@unique([userId, platform])
}

enum SocialPlatform {
  GITHUB
  LINKEDIN
  X
  PORTFOLIO
  OTHER
}

model Project {
  id                    String          @id @default(cuid())
  title                 String
  description           String          @db.Text
  createdById           String
  desiredRoles          String[]                     // e.g., ["Frontend", "UI/UX"]
  semesterPreference    Int?
  departmentPreference  String?
  status                ProjectStatus   @default(OPEN)
  createdAt             DateTime        @default(now())
  updatedAt             DateTime        @updatedAt

  // Relations
  createdBy             User            @relation(fields: [createdById], references: [id])
  requiredSkills        RequiredSkill[]
  matches               Match[]
  applicants            ProjectApplicant[]

  @@index([status, createdAt(sort: Desc)]) // For listing open projects
}

enum ProjectStatus {
  OPEN
  CLOSED
  IN_PROGRESS
}

model RequiredSkill {
  id        String  @id @default(cuid())
  projectId String
  name      String                           // "Node.js"
  weight    Int                              // 1-5 importance
  project   Project @relation(fields: [projectId], references: [id], onDelete: Cascade)

  @@unique([projectId, name])
}

model ProjectApplicant {
  id        String            @id @default(cuid())
  projectId String
  userId    String
  note      String?           @db.Text           // Optional message from applicant
  status    ApplicationStatus @default(PENDING)  // PENDING | ACCEPTED | DECLINED
  appliedAt DateTime          @default(now())
  project   Project           @relation(fields: [projectId], references: [id], onDelete: Cascade)
  user      User              @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@unique([projectId, userId])
}

enum ApplicationStatus {
  PENDING
  ACCEPTED
  DECLINED
}

// ⭐ NEW: Save people and projects for later
model Bookmark {
  id         String         @id @default(cuid())
  userId     String
  targetType BookmarkTarget                    // USER | PROJECT
  targetId   String
  createdAt  DateTime       @default(now())
  user       User           @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@unique([userId, targetType, targetId])
}

enum BookmarkTarget {
  USER
  PROJECT
}

// ⭐ NEW: In-app notifications
model Notification {
  id        String    @id @default(cuid())
  userId    String
  type      String                             // "APPLICATION_RECEIVED", "APPLICATION_ACCEPTED", etc.
  payload   Json                               // Flexible data — e.g., { projectId, applicantName }
  readAt    DateTime?
  createdAt DateTime  @default(now())
  user      User      @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([userId, readAt])
}

model Match {
  id             String      @id @default(cuid())
  projectId      String
  userId         String
  matchScore     Int                        // 0-100 percentage
  status         MatchStatus @default(PENDING)
  createdAt      DateTime    @default(now())

  // Relations
  project        Project     @relation(fields: [projectId], references: [id], onDelete: Cascade)
  user           User        @relation(fields: [userId], references: [id], onDelete: Cascade)
  skillBreakdown MatchSkillDetail[]

  @@unique([projectId, userId])             // One match per user per project
  @@index([userId, matchScore(sort: Desc)]) // Fast lookup by user, sorted by score
}

enum MatchStatus {
  PENDING
  ACCEPTED
  DECLINED
}

model MatchSkillDetail {
  id             String @id @default(cuid())
  matchId        String
  skill          String
  userLevel      Int
  requiredWeight Int
  contribution   Int                        // userLevel × requiredWeight
  match          Match  @relation(fields: [matchId], references: [id], onDelete: Cascade)
}
```

### Why This Schema is Better Than Firestore

| Feature | Firestore (Before) | Prisma + PostgreSQL (Now) |
|---------|--------------------|--------------------------|
| **Skills** | Embedded array in user doc — can't query across users by skill | Normalized `UserSkill` table — `WHERE name = 'React' AND level >= 3` |
| **Filtering** | Max 1 compound query, rest is client-side | Unlimited WHERE/JOIN/ORDER combinations |
| **Match scores** | Full collection scan to compute | SQL aggregation in a single query |
| **Data integrity** | No foreign keys, manual cleanup | Cascading deletes, unique constraints |
| **Types** | Manual interfaces, can drift | Auto-generated from schema, always in sync |

### NextAuth.js Configuration

```typescript
// src/lib/auth.ts
import { NextAuthOptions } from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import { PrismaAdapter } from '@next-auth/prisma-adapter';
import prisma from './prisma';

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  callbacks: {
    async signIn({ user }) {
      // ⭐ College email gate — reject non-college emails
      if (!user.email?.endsWith('@college.edu')) {
        return false; // Blocks sign-in
      }
      return true;
    },
    async session({ session, user }) {
      // Attach userId and profile status to session
      session.user.id = user.id;
      const dbUser = await prisma.user.findUnique({
        where: { id: user.id },
        select: { isProfileComplete: true, isFoundingMember: true },
      });
      session.user.isProfileComplete = dbUser?.isProfileComplete ?? false;
      session.user.isFoundingMember = dbUser?.isFoundingMember ?? false;
      return session;
    },
  },
  pages: {
    signIn: '/auth/login',
    newUser: '/auth/onboarding', // Redirect new users to profile setup
  },
};
```

### Access Control (Middleware)

Instead of Firestore Security Rules, we use **Next.js Middleware** + **API route checks**:

```typescript
// middleware.ts (root of project)
import { withAuth } from 'next-auth/middleware';

export default withAuth({
  pages: { signIn: '/auth/login' },
});

export const config = {
  matcher: ['/app/:path*'], // Protect all /app/* routes
};
```

```typescript
// API route access control pattern
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export async function GET(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }
  // User is authenticated — proceed with Prisma query
  const users = await prisma.user.findMany({ include: { skills: true } });
  return Response.json(users);
}
```

---

## 10. Matching Engine

### Algorithm Deep Dive

The matching engine is the core differentiator. It uses **weighted complementarity scoring**, not simple keyword search.

#### Step 1: Skill Intersection

```typescript
function getSkillIntersection(
  userSkills: Skill[],
  requiredSkills: RequiredSkill[],
): SkillMatchDetail[] {
  return requiredSkills
    .filter((req) =>
      userSkills.some((us) => us.name.toLowerCase() === req.name.toLowerCase()),
    )
    .map((req) => {
      const userSkill = userSkills.find(
        (us) => us.name.toLowerCase() === req.name.toLowerCase(),
      )!;
      return {
        skill: req.name,
        userLevel: userSkill.level,
        requiredWeight: req.weight,
        contribution: userSkill.level * req.weight,
      };
    });
}
```

#### Step 2: Score Calculation

```typescript
function calculateMatchScore(
  userSkills: Skill[],
  requiredSkills: RequiredSkill[],
): number {
  const intersection = getSkillIntersection(userSkills, requiredSkills);

  if (intersection.length === 0) return 0;

  const actualScore = intersection.reduce(
    (sum, match) => sum + match.contribution,
    0,
  );

  const maxPossibleScore = requiredSkills.reduce(
    (sum, req) => sum + 5 * req.weight,
    0, // Max level is 5
  );

  return Math.round((actualScore / maxPossibleScore) * 100);
}
```

#### Step 3: Example Calculation

```
Project: "Building a SaaS"
Required: Node.js (weight: 3), Firebase (weight: 2), React (weight: 1)

User: Arjun
Skills: Node.js (level: 4), Firebase (level: 3), Python (level: 5)

Intersection: Node.js ✓, Firebase ✓
  Node.js:  4 × 3 = 12
  Firebase: 3 × 2 = 6
  Total actual: 18

Max possible: (5×3) + (5×2) + (5×1) = 30

Score: 18/30 = 60% → "Good Match ⚡"
```

#### Match Quality Labels

| Score Range | Label         | Emoji |
| ----------- | ------------- | ----- |
| 90-100%     | Perfect Match | 🏆    |
| 75-89%      | Strong Match  | 🔥    |
| 50-74%      | Good Match    | ⚡    |
| 25-49%      | Partial Match | 🌱    |
| 0-24%       | Weak Match    | ❄️    |

#### API Route Trigger (replaces Firebase Cloud Functions)

```typescript
// src/app/api/projects/route.ts
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import prisma from '@/lib/prisma';

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return Response.json({ error: 'Unauthorized' }, { status: 401 });

  const { title, description, requiredSkills, desiredRoles, semesterPreference, departmentPreference } = await req.json();

  // ⭐ Create project + trigger matching in one transaction
  const project = await prisma.project.create({
    data: {
      title,
      description,
      createdById: session.user.id,
      desiredRoles,
      semesterPreference,
      departmentPreference,
      requiredSkills: {
        create: requiredSkills.map((s: any) => ({ name: s.name, weight: s.weight })),
      },
    },
    include: { requiredSkills: true },
  });

  // ⭐ Run matching engine using Prisma queries (not full collection scan!)
  const users = await prisma.user.findMany({
    where: {
      id: { not: session.user.id }, // Exclude project creator
      skills: { some: { name: { in: requiredSkills.map((s: any) => s.name) } } },
    },
    include: { skills: true },
  });

  const matchData = users
    .map(user => {
      const intersection = getSkillIntersection(user.skills, project.requiredSkills);
      const score = calculateMatchScore(intersection, project.requiredSkills);
      return { userId: user.id, score, breakdown: intersection };
    })
    .filter(m => m.score >= 25)
    .sort((a, b) => b.score - a.score)
    .slice(0, 20);

  // ⭐ Batch insert matches with Prisma transaction
  await prisma.$transaction(
    matchData.map(m =>
      prisma.match.create({
        data: {
          projectId: project.id,
          userId: m.userId,
          matchScore: m.score,
          skillBreakdown: {
            create: m.breakdown.map(b => ({
              skill: b.skill,
              userLevel: b.userLevel,
              requiredWeight: b.requiredWeight,
              contribution: b.contribution,
            })),
          },
        },
      })
    )
  );

  return Response.json({ project, matchCount: matchData.length }, { status: 201 });
}
```

> **⭐ Key optimization:** The Prisma query `skills: { some: { name: { in: [...] } } }` pre-filters users who have at least one matching skill, avoiding a full table scan. This is impossible with Firestore's embedded arrays.

---

## 11. Component Reference

### Landing Page Components

| Component        | File                                    | Props                            | Purpose                                          |
| ---------------- | --------------------------------------- | -------------------------------- | ------------------------------------------------ |
| `HeroSection`    | `components/landing/HeroSection.tsx`    | none                             | Full-screen emotional hook with typing animation |
| `ProblemSection` | `components/landing/ProblemSection.tsx` | none                             | Split-screen parallax showing skill mismatch     |
| `FeaturesSection`| `components/landing/FeaturesSection.tsx`| none                             | Feature cards grid with hover interactions       |
| `MatchingShowcase`| `components/landing/MatchingShowcase.tsx`| none                            | Matching formula step-by-step visualization      |
| `FinalCTA`       | `components/landing/FinalCTA.tsx`       | none                             | Closing call-to-action section                   |
| `FloatingTags`   | `components/landing/FloatingTags.tsx`   | `tags: string[]`                 | Orbiting skill tag pills                         |
| `ProfileCard`    | `components/landing/ProfileCard.tsx`    | `user: MockUser`                 | Demo profile card with glassmorphism             |
| `StatsCounter`   | `components/landing/StatsCounter.tsx`   | `target: number, suffix: string` | Animated number counter                          |
| `FormulaDisplay` | `components/landing/FormulaDisplay.tsx` | `steps: CalcStep[]`              | Step-by-step formula animation                   |

### Application Components

| Component              | File                                          | Purpose                                                       | Key Animations |
| ---------------------- | --------------------------------------------- | ------------------------------------------------------------- | -------------- |
| `ProfileForm`          | `components/app/ProfileForm.tsx`              | Multi-step form: identity, academic, skills, interests, socials | `pageSlideIn` between steps, `layout` on preview |
| `ProfileCompleteness`  | `components/app/ProfileCompleteness.tsx`      | Profile completeness percentage bar                            | `progressBarFill` with glow |
| `SocialLinksEditor`    | `components/app/SocialLinksEditor.tsx`        | Add/edit/toggle visibility of social links                     | `staggerItem` rows, toggle spring |
| `SkillSelector`        | `components/app/SkillSelector.tsx`            | Multi-select with level slider (1-5)                           | `tagHover`, `scaleIn` on add |
| `ProjectCard`          | `components/app/ProjectCard.tsx`              | "Help Wanted" post card with required skills + desired roles   | `staggerItem` + `cardHover` |
| `ProjectForm`          | `components/app/ProjectForm.tsx`              | Create/edit project posting with desired roles                 | `confetti` on submit success |
| `FilterBar`            | `components/app/FilterBar.tsx`               | Dropdowns: semester, department, skill, role, availability      | `dropdownEnter`, `layout` reflow |
| `MatchCard`            | `components/app/MatchCard.tsx`               | Match result with score, skill breakdown                       | `scoreReveal`, `cardHover`, `confetti` on accept |
| `ApplicationCard`      | `components/app/ApplicationCard.tsx`         | Application status card with accept/decline                    | `staggerItem`, `glowPulseSubtle` pending |
| `BookmarkButton`       | `components/app/BookmarkButton.tsx`          | Save/unsave heart/bookmark icon button                         | `scaleInBounce` + green flash + `successRipple` |
| `NotificationList`     | `components/app/NotificationList.tsx`        | In-app notification feed with mark-read                        | `staggerItem`, `borderGlow` unread |
| `FoundingBadge`        | `components/app/FoundingBadge.tsx`           | Gold badge for first 30 users                                  | Gold `glowPulseSubtle` infinite |

### UI Components

| Component  | File                           | Purpose                                                                  |
| ---------- | ------------------------------ | ------------------------------------------------------------------------ |
| `Button`   | `components/ui/Button.tsx`     | Variants: `primary` (neon green), `secondary`, `danger`, `ghost`. Sizes: `sm`, `md`, `lg`. Loading state (spinner ring). `motion.button` with `buttonHover`. |
| `Input`    | `components/ui/Input.tsx`      | Dark input with neon border on focus. Label + error message slots. Error state: red pulse. |
| `Card`     | `components/ui/Card.tsx`       | Glassmorphism card. `motion.div` with `cardHover`. Accepts `className` override. |
| `Badge`    | `components/ui/Badge.tsx`      | Small pill badge. Variants: `default`, `success`, `warning`, `error`, `founding` (gold glow). |
| `Modal`    | `components/ui/Modal.tsx`      | Overlay + centered glassmorphism card. `AnimatePresence` + `modalEnter`. Click outside / Escape to close. |
| `Toast`    | `components/ui/Toast.tsx`      | Bottom-right notification toast. Auto-dismiss 5s with shrinking progress bar. Variants: success/error/info. Max 3 stacked. |
| `Loader`   | `components/ui/Loader.tsx`     | Spinning ring (`rotateInfinite`, 1s). Sizes: `sm`/`md`/`lg`. Also `SkeletonLoader` with shimmer presets (Card, Line, Avatar, ProfilePage, ProjectCard). |

### Custom Hooks Reference

| Hook                  | File                          | Purpose & API                                                                          |
| --------------------- | ----------------------------- | -------------------------------------------------------------------------------------- |
| `useSession`          | `hooks/useSession.ts`         | Wraps NextAuth.js `useSession()`. Returns `{ session, status }`. Redirects to login if unauthenticated in app routes. |
| `useProfile`          | `hooks/useProfile.ts`         | Fetches current user profile from GET `/api/users/me`. Returns `{ profile, isLoading, error, mutate }`. Uses SWR or React state + useEffect. Provides `updateProfile(data)` that calls PUT `/api/users/me` and revalidates. |
| `useProjects`         | `hooks/useProjects.ts`        | Fetches project list from GET `/api/projects` with filter/sort params. Returns `{ projects, isLoading, error, loadMore, hasMore }`. Supports cursor-based pagination. |
| `useMatches`          | `hooks/useMatches.ts`         | Fetches matches for the current user from GET `/api/matches`. Returns `{ matches, isLoading, error }`. Each match includes `score`, `breakdown`, and `status`. Provides `updateMatchStatus(matchId, status)` for accept/decline via PUT `/api/matches/[matchId]`. |
| `useBookmarks`        | `hooks/useBookmarks.ts`       | Manages bookmarks. `{ bookmarks, isLoading, toggleBookmark(type, targetId), isBookmarked(type, targetId) }`. POST to add, DELETE to remove from `/api/bookmarks`. Optimistic UI updates (toggle state immediately, rollback on error). |
| `useNotifications`    | `hooks/useNotifications.ts`   | Fetches notifications from GET `/api/notifications`. Returns `{ notifications, unreadCount, isLoading, markAsRead(id), markAllRead }`. `unreadCount` used in Sidebar badge (red dot + number). |
| `useApplications`     | `hooks/useApplications.ts`    | Manages applications. `{ sentApplications, receivedApplications, isLoading, apply(projectId, message), updateStatus(appId, status) }`. Sent = user's outgoing applications. Received = applications to user's projects. |
| `useScrollAnimation`  | `hooks/useScrollAnimation.ts` | Intersection Observer + Framer Motion `useAnimation`. Returns `{ ref, controls, inView }`. Triggers `fadeInUp` when element enters viewport (threshold: 0.2). Used by all landing page sections. |

---

## 12. Animation System

> **Philosophy:** This application must feel alive. Every surface, interaction, and transition is crafted and intentional. The aesthetic is dark, futuristic, glowing, immersive — Vercel's website meets a cyberpunk dashboard. Nothing appears instantly. Every element animates in. Every card lifts on hover. Every number counts up. Every success triggers celebration.

### 12.0 Animation Rules (MANDATORY)

| # | Rule | Implementation |
|---|------|---------------|
| 1 | Nothing appears instantly | `whileInView` for scroll sections, `pageEnter` for pages, `staggerContainer` for lists |
| 2 | Every card is interactive | All cards are `motion.div` with `cardHover` (lift y:-8, glow, border shift) |
| 3 | Every button responds | `whileHover: { scale: 1.05 }` + `whileTap: { scale: 0.95 }`. Primary buttons glow brighter |
| 4 | Numbers animate | Match scores, stats, percentages count up from 0 via `morphNumber`/`countUp` |
| 5 | Page transitions are smooth | `AnimatePresence` + `pageEnter` for route changes |
| 6 | Loading = shimmer skeletons | Never blank screens. `skeletonShimmer` placeholders matching content layout |
| 7 | Success = celebration | `confetti` burst on accept/complete/post events |
| 8 | Lists stagger | `staggerContainer` + `staggerItem` for all grids/lists |
| 9 | Micro-interactions everywhere | Heart bounces, badge pops, pills scale, nav indicator slides, toggles spring |
| 10 | Smooth layout shifts | `layout` prop + `AnimatePresence` for filter/remove/reorder operations |
| 11 | Glow is the signature | CTA glow pulse, active elements glow, scores glow in tier color, cursor trail on landing |
| 12 | Reduced motion respect | `useReducedMotion()` check — disable animations for `prefers-reduced-motion: reduce` |

### 12.1 Advanced Visual Effects

**Animated Gradient Mesh Background (Landing + Login):**
Render 3–4 large blurry gradient blobs (neon green, magenta, dark blue) using absolutely positioned divs: `w-[600px] h-[600px] rounded-full blur-[120px] opacity-20`. Animate with Framer Motion `breathingGlow` (slow x/y drift over 15–25s, infinite, easeInOut). Behind all content (`z-0`, `pointer-events-none`).

**Grain/Noise Texture Overlay:**
CSS-only noise overlay using a tiny repeating SVG grain pattern at ~3% opacity. Applied globally via `::after` pseudo-element on body with `mix-blend-mode: overlay`. Adds depth, prevents flat digital look.

**Glassmorphism Depth Layers:**
Cards use layered glassmorphism — NOT flat:
```css
bg-gradient-to-br from-white/[0.07] to-white/[0.02]
backdrop-blur-xl
border border-white/10
shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]
```

**Aurora/Northern-Lights Effect (Hero):**
2 overlapping gradient divs behind hero text that slowly rotate + shift hue:
```css
@keyframes aurora {
  0%   { transform: rotate(0deg) scale(1.5); }
  50%  { transform: rotate(180deg) scale(1.2); }
  100% { transform: rotate(360deg) scale(1.5); }
}
```
Colors: neon green + magenta. `mix-blend-mode: screen`, ~10% opacity.

**Cursor Glow (Desktop only, Landing Page):**
Radial gradient follows cursor with slight lag: `motion.div` with `pointer-events-none fixed w-[400px] h-[400px] rounded-full bg-neon-green/5 blur-[80px]`. Transition: `{ type: 'spring', damping: 30 }`.

**Particle Field (Hero + Login):**
30–50 small dots (2–4px circles) with random position, random opacity (0.1–0.4), drifting upward/diagonally via infinite Framer Motion animations (8–20s duration). Some particles pulse in size. `pointer-events-none`. Mobile: reduce to 15–20.

### 12.2 Framer Motion Variants Library (Expanded)

```typescript
// src/styles/animations.ts — COMPLETE ANIMATION LIBRARY

// ─── ENTRANCE ANIMATIONS ─────────────────────────────────

export const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

export const fadeInDown = {
  hidden: { opacity: 0, y: -40 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5, ease: "easeOut" } },
};

export const slideInLeft = {
  hidden: { opacity: 0, x: -100 },
  visible: {
    opacity: 1, x: 0,
    transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] },
  },
};

export const slideInRight = {
  hidden: { opacity: 0, x: 100 },
  visible: {
    opacity: 1, x: 0,
    transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] },
  },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1, scale: 1,
    transition: { duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }, // overshoot
  },
};

export const scaleInBounce = {
  hidden: { opacity: 0, scale: 0.3 },
  visible: {
    opacity: 1, scale: 1,
    transition: { type: "spring", stiffness: 260, damping: 20 },
  },
};

export const rotateIn = {
  hidden: { opacity: 0, rotate: -10, scale: 0.9 },
  visible: {
    opacity: 1, rotate: 0, scale: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export const flipIn = {
  hidden: { opacity: 0, rotateX: -90 },
  visible: {
    opacity: 1, rotateX: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

export const blurIn = {
  hidden: { opacity: 0, filter: "blur(10px)" },
  visible: {
    opacity: 1, filter: "blur(0px)",
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export const slideUpSpring = {
  hidden: { opacity: 0, y: 80 },
  visible: {
    opacity: 1, y: 0,
    transition: { type: "spring", stiffness: 100, damping: 15, mass: 0.8 },
  },
};

// ─── CONTAINER & STAGGER ──────────────────────────────────

export const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};

export const staggerContainerFast = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05, delayChildren: 0.1 } },
};

export const staggerContainerSlow = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.2, delayChildren: 0.4 } },
};

export const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

// ─── TEXT ANIMATIONS ──────────────────────────────────────

export const typewriter = (delay: number = 0) => ({
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.8, delay, ease: "easeOut" },
  },
});

// characterReveal: Split heading into individual characters,
// animate each with staggerChildren: 0.03 → wave text reveal
// wordReveal: Split subtitle into words,
// animate each with staggerChildren: 0.08, blur(4px) → blur(0px)

// countUp(target, duration): useMotionValue + useTransform + animate
// from 0 → target over duration. Display with Math.round().

// ─── INFINITE/LOOPING ─────────────────────────────────────

export const glowPulse = {
  animate: {
    boxShadow: [
      "0 0 20px rgba(0,255,157,0.3)",
      "0 0 60px rgba(0,255,157,0.6)",
      "0 0 20px rgba(0,255,157,0.3)",
    ],
    transition: { duration: 2, repeat: Infinity, ease: "easeInOut" },
  },
};

export const glowPulseSubtle = {
  animate: {
    boxShadow: [
      "0 0 10px rgba(0,255,157,0.1)",
      "0 0 25px rgba(0,255,157,0.25)",
      "0 0 10px rgba(0,255,157,0.1)",
    ],
    transition: { duration: 3, repeat: Infinity, ease: "easeInOut" },
  },
};

export const borderGlow = {
  animate: {
    borderColor: [
      "rgba(255,255,255,0.1)",
      "rgba(0,255,157,0.4)",
      "rgba(255,255,255,0.1)",
    ],
    transition: { duration: 3, repeat: Infinity, ease: "easeInOut" },
  },
};

export const orbitFloat = (index: number) => ({
  animate: {
    x: [0, Math.sin(index * 1.5) * 30, 0],
    y: [0, Math.cos(index * 1.5) * 20, 0],
    rotate: [0, Math.sin(index) * 5, 0],
    transition: { duration: 4 + index, repeat: Infinity, ease: "easeInOut" },
  },
});

export const float = {
  animate: {
    y: [0, -10, 0],
    transition: { duration: 3, repeat: Infinity, ease: "easeInOut" },
  },
};

export const floatSlow = {
  animate: {
    y: [0, -6, 0],
    transition: { duration: 5, repeat: Infinity, ease: "easeInOut" },
  },
};

export const pulseScale = {
  animate: {
    scale: [1, 1.05, 1],
    transition: { duration: 2, repeat: Infinity, ease: "easeInOut" },
  },
};

export const shimmer = {
  animate: {
    backgroundPosition: ["-200% 0", "200% 0"],
    transition: { duration: 3, repeat: Infinity, ease: "linear" },
  },
};

export const breathingGlow = {
  animate: {
    opacity: [0.5, 1, 0.5],
    scale: [0.98, 1.02, 0.98],
    transition: { duration: 4, repeat: Infinity, ease: "easeInOut" },
  },
};

// ─── HOVER / INTERACTION ──────────────────────────────────

export const cardHover = {
  whileHover: {
    y: -8,
    boxShadow: "0 20px 60px rgba(0,255,157,0.15), 0 0 40px rgba(0,255,157,0.1)",
    borderColor: "rgba(0,255,157,0.3)",
    transition: { duration: 0.3, ease: "easeOut" },
  },
};

export const buttonHover = {
  whileHover: { scale: 1.05, transition: { duration: 0.2 } },
  whileTap: { scale: 0.95 },
};

export const buttonHoverGlow = {
  whileHover: {
    scale: 1.05,
    boxShadow: "0 0 40px rgba(0,255,157,0.5)",
    transition: { duration: 0.2 },
  },
  whileTap: { scale: 0.95 },
};

export const iconHover = {
  whileHover: {
    scale: 1.2, rotate: 10,
    transition: { type: "spring", stiffness: 300 },
  },
  whileTap: { scale: 0.9 },
};

export const tagHover = {
  whileHover: {
    scale: 1.1,
    boxShadow: "0 0 15px rgba(0,255,157,0.2)",
    transition: { duration: 0.2 },
  },
  whileTap: { scale: 0.95 },
};

// ─── PAGE TRANSITIONS ─────────────────────────────────────

export const pageEnter = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1, y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
  exit: { opacity: 0, y: -20, transition: { duration: 0.2 } },
};

export const modalEnter = {
  initial: { opacity: 0, scale: 0.95, y: 10 },
  animate: {
    opacity: 1, scale: 1, y: 0,
    transition: { type: "spring", stiffness: 300, damping: 25 },
  },
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.15 } },
};

export const bottomSheetEnter = {
  initial: { y: "100%" },
  animate: {
    y: 0,
    transition: { type: "spring", stiffness: 300, damping: 30 },
  },
  exit: { y: "100%", transition: { duration: 0.2 } },
};

export const drawerSlideIn = {
  initial: { x: "-100%" },
  animate: {
    x: 0,
    transition: { type: "spring", stiffness: 300, damping: 30 },
  },
  exit: { x: "-100%", transition: { duration: 0.2 } },
};

export const toastEnter = {
  initial: { opacity: 0, x: 100, scale: 0.9 },
  animate: {
    opacity: 1, x: 0, scale: 1,
    transition: { type: "spring", stiffness: 200, damping: 20 },
  },
  exit: { opacity: 0, x: 100, transition: { duration: 0.2 } },
};

export const dropdownEnter = {
  initial: { opacity: 0, y: -10, scale: 0.95 },
  animate: {
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.15, ease: "easeOut" },
  },
  exit: { opacity: 0, y: -10, scale: 0.95, transition: { duration: 0.1 } },
};

// ─── SPECIAL EFFECTS ──────────────────────────────────────

// lineDrawSVG: pathLength 0→1 over 1.5s for SVG connection lines
// scoreReveal: count up 0→score then pulse scale [1, 1.2, 1] with glow
// confetti: 30-50 colored particles (green, magenta, white)
//   spray upward, arc with gravity, fade out
// successRipple: circular ripple from click point, scale 0→3, opacity 0.5→0
// skeletonShimmer: gradient sweep animation for loading placeholders
// morphNumber: smooth value transitions via motion value animate
// notificationBadgePop: scale [1, 1.4, 1] + neon green flash
// progressBarFill: width 0→target% with glow on filled portion
```

### 12.3 Scroll-Triggered Animation Pattern

```tsx
import { motion, useScroll, useTransform } from "framer-motion";

function StickySection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.8, 1]);
  const x = useTransform(scrollYProgress, [0.2, 0.6], [-100, 0]);

  return (
    <section ref={ref} style={{ height: "300vh" }}>
      <div className="sticky top-0 h-screen">
        <motion.div style={{ opacity, scale, x }}>
          {/* Content reveals as you scroll */}
        </motion.div>
      </div>
    </section>
  );
}
```

### 12.4 Per-Component Animation Map

| Component | Entrance | Hover | Interaction | Special |
|-----------|----------|-------|-------------|---------|
| `HeroSection` | `characterReveal` (heading), `wordReveal` (subtitle) | — | CTA `successRipple` | Aurora, particles, cursor glow, gradient mesh |
| `ProblemSection` | `slideInLeft`/`slideInRight` (cards), `scaleIn` (X icon) | — | — | `countUp` for stats |
| `FeaturesSection` | `staggerContainer` + `scaleIn` (cards) | `cardHover` | — | `lineDrawSVG` for connection, `scaleInBounce` for match badge |
| `MatchingShowcase` | `slideInLeft` (steps, staggered) | — | — | `scoreReveal` for final %, typewriter for formula |
| `FinalCTA` | `fadeInUp` (heading), `staggerItem` (trust bar) | `buttonHoverGlow` (CTA) | — | `glowPulse` on CTA |
| `ProjectCard` | `staggerItem` | `cardHover` | — | `tagHover` on skill pills |
| `MatchCard` | `staggerItem` | `cardHover` | `successRipple` on Apply | `scoreReveal`, `confetti` on accept |
| `BookmarkButton` | — | `iconHover` | `scaleInBounce` + green flash on toggle | `successRipple` |
| `NotificationList` | `staggerContainer` + `staggerItem` | — | Read state transition | `borderGlow` on unread items |
| `Modal` | `modalEnter` (spring) | — | — | Overlay backdrop blur fade |
| `Toast` | `toastEnter` (spring slide) | — | — | Shrinking progress bar |
| `Dropdown` | `dropdownEnter` | — | — | — |
| `Sidebar` | `drawerSlideIn` (mobile) | `iconHover` on nav items | — | `layoutId` for active indicator |
| `Badge (founding)` | `scaleInBounce` | — | — | Gold `glowPulseSubtle` infinite |
| `FilterBar` | — | — | `AnimatePresence` + `layout` on filter change | Cards reposition smoothly |
| `ProfileForm` | `pageSlideIn` between steps | — | — | `layout` on preview card |
| `Loader` | — | — | — | `skeletonShimmer` gradient sweep |
| `Stats` | `scaleIn` with stagger | — | — | `morphNumber` count up |

---

## 13. API & Data Flow

### Authentication Flow

```
1. User clicks "Join MergeMe"
2. NextAuth.js signIn() → Google OAuth popup
3. signIn callback checks email domain → must be @college.edu
4. Prisma Adapter auto-creates User + Account records
5. If new user (isProfileComplete === false) → redirect to /auth/onboarding
6. If existing → redirect to /app (dashboard), update lastActiveAt
```

### Onboarding Flow (5 Steps)

```
Step 1: Identity       → Name + Headline + Bio
Step 2: Academic       → Department + Semester + Roles (multi-select) + Availability (hrs/week) + Looking For
Step 3: Skills         → Multi-select from SKILL_TAGS with level slider (1-5) per skill
Step 4: Interests      → Multi-select from INTEREST_TAGS
Step 5: Social Links   → GitHub, LinkedIn, X, Portfolio, Other URLs + per-link visibility toggles + Live profile preview
→ Submit: PUT /api/users/me → set isProfileComplete: true → redirect based on lookingFor
```

### Profile CRUD (Prisma)

```typescript
// CREATE/UPDATE profile (with social links)
const user = await prisma.user.update({
  where: { id: session.user.id },
  data: {
    name, headline, semester, department, bio,
    roles, availabilityHours, lookingFor, profileVisibility,
    isProfileComplete: true,
    lastActiveAt: new Date(),
    skills: {
      deleteMany: {},  // Clear existing skills
      create: skills.map(s => ({ name: s.name, level: s.level })),
    },
    interests: {
      deleteMany: {},
      create: interests.map(i => ({ name: i })),
    },
    socialLinks: {
      deleteMany: {},
      create: socialLinks.map(l => ({ platform: l.platform, url: l.url, isVisible: l.isVisible })),
    },
  },
  include: { skills: true, interests: true, socialLinks: true },
});

// READ user with skills + visible social links
const user = await prisma.user.findUnique({
  where: { id: userId },
  include: {
    skills: true,
    interests: true,
    socialLinks: isOwnProfile ? true : { where: { isVisible: true } },
  },
});
```

### Project CRUD (Prisma)

```typescript
// LIST open projects with required skills
const projects = await prisma.project.findMany({
  where: { status: 'OPEN' },
  include: { requiredSkills: true, createdBy: true },
  orderBy: { createdAt: 'desc' },
  take: 20,
  skip: page * 20,
});
```

### Filter Query Construction (⭐ Prisma vs Firestore)

```typescript
// src/app/api/users/route.ts
async function getFilteredUsers(filters: FilterState) {
  // ⭐ ALL filtering happens server-side in one SQL query!
  const users = await prisma.user.findMany({
    where: {
      profileVisibility: 'CAMPUS',              // ⭐ Privacy: only list campus-visible
      ...(filters.semester && { semester: filters.semester }),
      ...(filters.department && { department: filters.department }),
      ...(filters.skill && {
        skills: { some: { name: filters.skill } },  // ⭐ No client-side filtering needed!
      }),
      ...(filters.role && {
        roles: { has: filters.role },            // ⭐ Filter by role (Prisma array filter)
      }),
      ...(filters.availability && {
        availabilityHours: { gte: filters.availability },
      }),
    },
    include: {
      skills: true,
      interests: true,
      socialLinks: { where: { isVisible: true } },  // ⭐ Only visible links in listing
    },
    orderBy: filters.sort === 'recentlyActive'
      ? { lastActiveAt: 'desc' }
      : { createdAt: 'desc' },
  });
  return users;
}

// Firestore equivalent required client-side filtering for skills.
// Prisma does it all in one SQL query with JOINs.
```

### Complete API Endpoint Reference

| Route                              | Method | Purpose                                                              | Auth Required | Key Details                                                                                  |
| ---------------------------------- | ------ | -------------------------------------------------------------------- | ------------- | -------------------------------------------------------------------------------------------- |
| `/api/auth/[...nextauth]`         | *      | NextAuth.js handler (Google OAuth)                                   | No            | `signIn` callback gates `@college.edu` emails                                                |
| `/api/users`                       | GET    | List/filter users                                                    | Yes           | Params: `semester`, `department`, `skill`, `role`, `availability`, `sort` (recentlyActive/bestMatch). Only `profileVisibility: CAMPUS` users returned. Social links filtered to `isVisible: true`. |
| `/api/users`                       | POST   | Create user (upsert from OAuth)                                      | Yes           | Auto-called by NextAuth adapter                                                               |
| `/api/users/me`                    | GET    | Get current user's full profile                                       | Yes           | Includes all skills, interests, social links (visible and hidden)                             |
| `/api/users/me`                    | PUT    | Update profile, settings, social links                                | Yes           | Accepts partial updates. Handles skills/interests/socialLinks via `deleteMany` + `create`     |
| `/api/users/me`                    | DELETE | Delete account permanently                                            | Yes           | Cascading delete of all user data. Signs out and redirects to landing                         |
| `/api/users/[userId]`             | GET    | Get public profile of another user                                    | Yes           | Returns only `isVisible: true` social links. Returns 403 if user is PRIVATE                   |
| `/api/projects`                    | GET    | List open projects                                                    | Yes           | Params: `department`, `semester`, `skill`, `role`. Cursor-based pagination (`cursor`, `take`). Includes `requiredSkills` and `createdBy` |
| `/api/projects`                    | POST   | Create a project + trigger matching                                  | Yes           | Body: `{ title, description, desiredRoles, semesterPref, deptPref, requiredSkills: [{name, weight}] }`. Auto-runs matching engine after creation |
| `/api/projects/[id]`              | GET    | Get single project with applicants (if owner)                        | Yes           | Owner sees full applicant list. Others see project + their own application status             |
| `/api/projects/[id]`              | PUT    | Update project (owner only)                                           | Yes           | Can update status to OPEN/IN_PROGRESS/CLOSED                                                 |
| `/api/applications`               | POST   | Apply to a project                                                    | Yes           | Body: `{ projectId, message }`. Creates notification for project owner                       |
| `/api/applications/[applicationId]`| PUT   | Accept/decline application (project owner only)                      | Yes           | Body: `{ status: 'ACCEPTED' | 'DECLINED' }`. Creates notification for applicant             |
| `/api/bookmarks`                   | GET    | List current user's bookmarks                                         | Yes           | Returns bookmarks with target info (user name/headline or project title)                     |
| `/api/bookmarks`                   | POST   | Create bookmark                                                       | Yes           | Body: `{ targetType: 'USER' | 'PROJECT', targetId }`. No duplicates                         |
| `/api/bookmarks`                   | DELETE | Remove bookmark                                                       | Yes           | Body: `{ targetType, targetId }`. Must own the bookmark                                      |
| `/api/notifications`               | GET    | List notifications + unread count                                     | Yes           | Ordered by `createdAt: desc`. Response includes `{ notifications: [...], unreadCount: number }` |
| `/api/notifications`               | POST   | Mark notifications as read                                            | Yes           | Body: `{ notificationIds: string[] }` or `{ markAllRead: true }`. Sets `readAt` to now       |
| `/api/matches`                     | GET    | List matches for current user                                         | Yes           | Includes project, skill breakdown, score. Ordered by `matchScore: desc`                      |
| `/api/matches/[matchId]`          | PUT    | Accept/decline a match                                                | Yes           | Body: `{ status: 'ACCEPTED' | 'DECLINED' }`. Creates notification for project owner         |

---

## 14. Security & Auth

### Authentication Requirements

| Requirement | Implementation |
|-------------|---------------|
| College email only | NextAuth.js `signIn` callback checks `user.email.endsWith('@college.edu')` |
| No anonymous access | Next.js Middleware protects `/app/*` routes via `withAuth` |
| Profile ownership | API routes check `session.user.id === userId` before mutations |
| Project ownership | API routes check `project.createdById === session.user.id` |
| Match integrity | Matches created only by server-side API routes (no direct client writes) |
| Skill limit | Prisma schema + API validation: `skills.length <= 20` |
| Privacy enforcement | Users with `profileVisibility: PRIVATE` excluded from listing results. Social links with `isVisible: false` never returned in public API responses |
| Application ownership | Only the project owner can accept/decline applications. Only the applicant can view their own application details |
| Rate limiting | API route middleware with in-memory or Redis rate limiter |
| Data integrity | PostgreSQL foreign keys + unique constraints prevent orphaned/duplicate data |

### Environment Variable Security

```
# .env.local — NEVER commit to git
# .gitignore must include:
.env.local
.env*.local
.env
```

---

## 15. Performance & Optimization

### Targets

| Metric        | Target          | How                                                     |
| ------------- | --------------- | ------------------------------------------------------- |
| LCP           | < 2s            | Static generation for landing page                      |
| FID           | < 100ms         | Minimal JS on initial load                              |
| CLS           | < 0.1           | Fixed dimensions for all animated elements              |
| Animation FPS | 60fps           | Use `transform` and `opacity` only; `will-change` hints |
| Bundle size   | < 200KB gzipped | Tree-shake Framer Motion, lazy load sections            |

### Optimization Techniques

1. **Lazy load sections:** Use `dynamic()` import for below-fold sections
2. **Image optimization:** Next.js `<Image>` with `priority` on hero
3. **Font optimization:** `next/font` for Google Fonts (Inter/Outfit)
4. **Animation performance:** Only animate `transform` and `opacity` (GPU-accelerated)
5. **Database queries:** Prisma query optimization with `select` for partial reads, `take`/`skip` for pagination

---

## 16. Responsive Design

The entire MergeMe application is built **mobile-first**. Default (base) Tailwind styles target phones (< 768px); tablet and desktop overrides are applied via `md:` (768px+) and `lg:` (1024px+) breakpoints. Every page, component, and layout must work seamlessly from **320px** (small phones) to **1440px+** (large desktops) with zero horizontal overflow or broken layouts.

### 16.1 Breakpoints

| Token   | Min-Width | Target Devices                    |
| ------- | --------- | --------------------------------- |
| (base)  | 0–767px   | Phones (320px–767px)              |
| `md:`   | 768px     | Tablets, small laptops            |
| `lg:`   | 1024px    | Desktops, large laptops           |
| `xl:`   | 1280px    | Large desktops (optional comfort) |

### 16.2 Global Responsive Rules

1. **Touch targets:** Every interactive element (button, link, toggle, dropdown) ≥ **44×44px** on mobile. Use `min-h-[44px] min-w-[44px]` or adequate padding.
2. **No horizontal overflow:** Apply `overflow-x-hidden` on the root layout. Never use fixed pixel widths that exceed the viewport.
3. **Max content width:** Main content areas use `max-w-7xl mx-auto px-4 md:px-6 lg:px-8`.
4. **Font scaling:** Hero heading `text-3xl sm:text-4xl md:text-5xl lg:text-7xl`. Section headings `text-2xl sm:text-3xl md:text-5xl`. Body stays `text-base`.
5. **Spacing scaling:** Section padding `py-16 md:py-24`, card padding `p-4 md:p-6`, gaps `gap-4 md:gap-6 lg:gap-8`.
6. **Images:** Always use `width: 100%` or Next.js `<Image>` with `fill` + `object-cover`. Never fixed pixel dimensions without a responsive wrapper.
7. **Hover vs touch:** Use Tailwind's `hover:` (auto-degrades). Pair Framer Motion `whileHover` with `whileTap` for touch devices. Rely on `:active` state feedback on mobile.

### 16.3 App Layout

#### Sidebar

| Viewport        | Behavior                                                                                                     |
| --------------- | ------------------------------------------------------------------------------------------------------------ |
| Mobile (< 768px)  | Hidden by default. Hamburger icon in top-left of Navbar. Click opens a **full-height slide-in drawer** (from left) with sidebar nav. Overlay behind. Close on link click or overlay click. Framer Motion `AnimatePresence` for enter/exit. |
| Tablet (768–1023px) | Collapsed icon-only rail (64px wide). Hover/click reveals labels.                                          |
| Desktop (1024px+)   | Full sidebar (240px) always visible.                                                                       |

Main content wrapper uses `lg:ml-[240px] md:ml-[64px] ml-0`.

#### Navbar

- **Mobile:** Hamburger icon (left), page title (center), notification bell + avatar (right). Search bar hidden — tap search icon to expand full-width.
- **Desktop:** Page title left, search bar center, notification bell + avatar right.

#### Main Content Area

- **Mobile:** Full-width with `px-4 py-4`. Single-column for all content.
- **Desktop:** `px-6 lg:px-8 py-6`. Multi-column layouts as specified per page.

### 16.4 Landing Page Responsive Behavior

**HeroSection:**
- Mobile: `px-4`, heading `text-3xl`, subtitle `text-base`, CTA button `w-full md:w-auto`. FloatingTags collapse into a horizontally auto-scrolling strip (`flex overflow-x-auto gap-3 scrollbar-hide`).
- Desktop: Centered content, heading `text-7xl`, tags orbit absolutely positioned.

**ProblemSection:**
- Mobile: Developer cards stack `flex-col`. Stats counter row becomes `grid grid-cols-1 sm:grid-cols-3 gap-4`.
- Desktop: Side-by-side cards `flex-row gap-8`. Stats in a single row.

**FeaturesSection:**
- Mobile: Feature cards `grid-cols-1 gap-4`. Profile connection cards stack vertically (line hidden or becomes vertical).
- Desktop: 2×2 grid `md:grid-cols-2 gap-6`. Side-by-side profile cards with SVG connection line.

**MatchingShowcase:**
- Mobile: Formula display full-width with `overflow-x-auto`. Match tier legend stacks vertically.
- Desktop: Full-width card layout with comfortable spacing.

**FinalCTA:**
- Mobile: CTA button `w-full`. Trust bar items wrap `flex-wrap`. Footer links stack.
- Desktop: CTA inline, trust bar in single row.

### 16.5 Per-Page Responsive Specifications

#### Dashboard (`/app`)

- **Mobile:** Single-column. Stats row wraps to `grid-cols-2 gap-3`. Dashboard sections stack vertically. Cards displayed as horizontal-scroll carousels where appropriate. "View all" links become full-width buttons.
- **Desktop:** Stats in single row. Sections use 2-column layout where logical (e.g., matches left, projects right).

#### Profile (`/app/profile`)

- **Mobile:** Single-column. Avatar + name + headline centered. Social links as icon row. Skills and interests `flex-wrap`. Privacy settings full-width. Edit form fields stack vertically. ProfileCompleteness bar full-width.
- **Desktop:** 2-column — left (avatar, name, social links), right (bio, skills, interests, availability, badges).

#### Public Profile (`/app/profile/[userId]`)

- Same as Profile but without edit controls. BookmarkButton floats fixed bottom-right on mobile, inline on desktop.

#### Help Wanted Board (`/app/projects`)

- **Mobile:** FilterBar becomes a **"Filters" button** → opens full-screen bottom sheet with stacked dropdowns and Apply/Clear buttons at bottom. Project cards `grid-cols-1`. FAB fixed bottom-right (56px circle, `+` icon).
- **Tablet:** `md:grid-cols-2`. FilterBar visible inline.
- **Desktop:** FilterBar horizontal inline. Cards `lg:grid-cols-3`.

#### Create Project (`/app/projects/new`)

- **Mobile:** Full-width form, single-column. Submit button full-width and sticky at bottom (`sticky bottom-0 bg-dark p-4`).
- **Desktop:** Centered `max-w-2xl mx-auto`. Submit button right-aligned.

#### Match Results (`/app/matches`)

- **Mobile:** MatchCards single-column. Score prominent at top. Action buttons stack vertically (Apply + Dismiss both full-width).
- **Desktop:** 2-column grid. Buttons side-by-side.

#### Project Detail (`/app/projects/[projectId]`)

- **Mobile:** Single-column. Title, description, roles/skills full-width. Owner card full-width. Apply button full-width sticky at bottom. Applicants stack vertically.
- **Desktop:** 2-column — main content (left, 2/3), owner card + apply (right sidebar, 1/3).

#### Onboarding (`/auth/onboarding`)

- **Mobile:** Full-screen wizard, each step fills viewport. Navigation buttons sticky full-width at bottom. Skill selector pills 2-column grid. Social links fields stacked. Live profile preview scrolls below form.
- **Desktop:** Centered `max-w-2xl mx-auto`. Step indicator at top. Live preview beside form on step 5 (side-by-side).

#### Login (`/auth/login`)

- **Mobile:** Glassmorphism card nearly full-width (`mx-4`). Sign-in button full-width.
- **Desktop:** Centered `max-w-md mx-auto`.

### 16.6 Component-Level Responsive Notes

| Component           | Mobile Behavior                                                           | Desktop Behavior                        |
| ------------------- | ------------------------------------------------------------------------- | --------------------------------------- |
| `SkillSelector`     | 2-col pill grid, sliders full-width, scrollable list                      | 3-4 col grid, inline sliders            |
| `SocialLinksEditor` | Platform icons stacked, URL input full-width, toggle icon right-aligned   | Inline rows: icon + input + toggle      |
| `ProfileForm`       | Step-by-step with prev/next at bottom, full-width fields                  | All steps visible or tabbed, max-w form |
| `FilterBar`         | "Filters" button → bottom sheet modal with stacked dropdowns              | Horizontal row of inline dropdowns      |
| `ProjectCard`       | Full-width, compact: title + 2-line desc + skills row (horizontal scroll) | Fixed-width in grid, full description   |
| `MatchCard`         | Full-width, score prominent, vertical action buttons                      | Grid card, buttons inline               |
| `ApplicationCard`   | Full-width, stacked layout, buttons full-width                            | Inline layout, buttons side by side     |
| `BookmarkButton`    | 44×44px touch target, bottom-right float on profile pages                 | Inline icon button                      |
| `NotificationList`  | Full-page or bottom sheet, items full-width                               | Dropdown list, max-width constrained    |
| `Toast`             | Full-width at bottom of screen, slides up                                 | Fixed bottom-right corner, auto-width   |
| `Modal`             | Full-screen bottom sheet (slide-up, top handle/close button)              | Centered overlay, `max-w-lg`            |
| `Dropdown`          | Full-width below trigger; bottom sheet for long lists                     | Inline popup                            |

### 16.7 Notifications Responsive Behavior

- **Mobile:** Tapping the bell icon navigates to a full-screen notifications page **or** opens a bottom sheet (slides up, max 60vh). Each notification item takes full width.
- **Desktop:** Dropdown panel under bell icon, `max-w-sm`, max 5 items visible with scroll.

### 16.8 Modal / Dialog Responsive Pattern

- **Mobile:** All modals become full-screen or bottom sheets (100% width, slide-up from bottom). Close button or swipe-down to dismiss. Form modals have sticky submit buttons at bottom.
- **Desktop:** Centered overlay with `max-w-lg mx-auto`, glassmorphism backdrop, click-outside to close.

### 16.9 Testing Requirements

Test on these viewport widths at minimum:

| Width   | Device Representative   |
| ------- | ----------------------- |
| 320px   | iPhone SE / small Android |
| 375px   | iPhone 12/13/14 standard |
| 414px   | iPhone Pro Max           |
| 768px   | iPad portrait / tablet   |
| 1024px  | iPad landscape / small laptop |
| 1280px  | Standard laptop          |
| 1440px  | Large desktop            |

**Verification checklist:**
- [ ] No horizontal scroll at any width
- [ ] No text overflow or clipping
- [ ] No overlapping elements
- [ ] All touch targets ≥ 44px
- [ ] All forms usable and submittable
- [ ] All modals accessible and dismissable
- [ ] Sidebar hamburger drawer works (open/close/overlay)
- [ ] Filter bottom sheet works on mobile
- [ ] Animations smooth at 60fps on low-end devices
- [ ] Images load and scale correctly

---

## 17. Deployment Guide

### Option A: Vercel + Neon PostgreSQL (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set env vars in Vercel dashboard:
# DATABASE_URL, NEXTAUTH_URL, NEXTAUTH_SECRET, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET

# Run Prisma migrations on production database
npx prisma migrate deploy

# Production deploy
vercel --prod
```

### Option B: Railway / Render

```bash
# Railway provides PostgreSQL + app hosting in one platform
# 1. Connect GitHub repo to Railway
# 2. Add PostgreSQL plugin
# 3. Set env vars (DATABASE_URL auto-provided by Railway)
# 4. Build command: npx prisma migrate deploy && npm run build
# 5. Start command: npm start
```

### Post-Deployment Checklist

- [ ] `DATABASE_URL` set in hosting platform (pointing to production PostgreSQL)
- [ ] `NEXTAUTH_URL` set to production URL
- [ ] `NEXTAUTH_SECRET` set (unique, random secret)
- [ ] Google OAuth credentials updated with production redirect URI
- [ ] `npx prisma migrate deploy` run against production database
- [ ] `npx prisma db seed` run if needed for initial data
- [ ] SSL certificate active
- [ ] OG meta tags render correctly (test with opengraph.xyz)
- [ ] Mobile responsive verified
- [ ] 60fps animations verified on low-end devices

---

## 18. Launch Strategy

### Phase 1: Closed Beta (Week 6)

| Action                       | Detail                                 |
| ---------------------------- | -------------------------------------- |
| Identify 20 serious builders | Hackathon people, coding club members  |
| Manual onboarding            | Personally invite, explain value       |
| "Founding Member" badge      | Exclusivity creates investment         |
| Collect feedback             | Google Form after 1 week of use        |
| Seed 5+ projects             | Your own + friends' real project needs |

### Phase 2: Soft Launch (Week 7)

| Action                      | Detail                          |
| --------------------------- | ------------------------------- |
| Demo in class               | Live walkthrough with projector |
| Present to GDSC/coding club | 5-minute demo + signup QR code  |
| Social proof                | "20+ builders already matched"  |

### Phase 3: Open Campus Launch (Week 8+)

| Action              | Detail                                  |
| ------------------- | --------------------------------------- |
| Instagram reel      | Screen recording of animated landing page |
| Campus posters      | QR code to landing page                 |
| Hackathon tie-in    | Partner with event organizers           |
| WhatsApp broadcasts | Batch announcements to groups           |
| Word of mouth       | Founding members recruit teammates      |

### Success Metrics

| Metric            | Week 6 Target | Week 8 Target |
| ----------------- | ------------- | ------------- |
| Registered users  | 20            | 100           |
| Active profiles   | 15            | 60            |
| Projects posted   | 5             | 25            |
| Matches generated | 20            | 150           |
| Teams formed      | 3             | 10            |

---

## 19. Development Roadmap

```
Week 1  ████████████████████  Setup + Auth + Profile Form
        • Create Next.js project
        • Initialize Prisma + PostgreSQL
        • Define schema + run first migration
        • NextAuth.js setup (Google + email gate)
        • Profile creation form
        • Prisma user CRUD via API routes

Week 2  ████████████████████  Projects + Filtering
        • "Help Wanted" board UI
        • Project posting form
        • Filter bar (semester, dept, skill)
        • Prisma project CRUD + filter queries
        • Database indexes via schema

Week 3  ████████████████████  Matching Engine
        • Weighted scoring algorithm
        • API Route trigger on project create
        • Match results page
        • Score breakdown visualization
        • Auto-notification logic

Week 4  ████████████████████  Animated Landing Page
        • Section 1: Hero + typing animation
        • Section 2: Problem split-screen
        • Section 3: Finder reveal (sticky)
        • Section 4: Matching engine visual
        • Section 5: CTA + footer

Week 5  ████████████████████  Security + Polish
        • NextAuth middleware + API route auth checks
        • Responsive testing (mobile-first)
        • Performance optimization (< 2s LCP)
        • Edge case handling
        • Onboarding flow polish

Week 6  ████████████████████  Beta Launch
        • Deploy to Vercel + Neon PostgreSQL
        • Run prisma migrate deploy + prisma db seed
        • Invite 20 founding members
        • Collect feedback
        • Bug fixes

Week 7  ████████████████████  Iterate + Soft Launch
        • Address beta feedback
        • Add missing features
        • Demo to coding club / class
        • Expand to 50 users

Week 8  ████████████████████  Full Launch + Metrics
        • Open registration
        • Campus marketing push
        • Usage analytics setup
        • Documentation finalized
        • Impact report for presentation
```

---

## 20. Research & References

### Comparable Projects Studied

| Project                                     | Tech Stack    | Relevance                   | Link                                                          |
| ------------------------------------------- | ------------- | --------------------------- | ------------------------------------------------------------- |
| TryOmar/team-finder                         | JavaScript    | University teammate finding | [GitHub](https://github.com/TryOmar/team-finder)              |
| DEVRhylme-Foundation/Team-Finder (HackMate) | Next.js, MERN | Hackathon skill matching    | [GitHub](https://github.com/DEVRhylme-Foundation/Team-Finder) |
| alagrin/project-matcher                     | JavaScript    | Project-interest connection | [GitHub](https://github.com/alagrin/project-matcher)          |
| kuhuhalder/match                            | JavaScript    | Study-buddy matching        | [GitHub](https://github.com/kuhuhalder/match)                 |
| awais-124/react-student-portal              | React         | Student portal reference    | [GitHub](https://github.com/awais-124/react-student-portal)   |

### Key Technical References

- [Prisma ORM Documentation](https://www.prisma.io/docs)
- [Prisma Schema Reference](https://www.prisma.io/docs/reference/api-reference/prisma-schema-reference)
- [NextAuth.js Documentation](https://next-auth.js.org)
- [NextAuth.js Prisma Adapter](https://next-auth.js.org/adapters/prisma)
- [Neon — Serverless PostgreSQL](https://neon.tech/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Intersection Observer API](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API)

---

## 21. Common Pitfalls & Mistakes

> [!CAUTION]
> These mistakes have killed similar student projects. Avoid them at all costs.

| ❌ Mistake                             | ✅ Solution                                         |
| -------------------------------------- | --------------------------------------------------- |
| Building chat system early             | Ship matching first; chat is Phase 2                |
| Complex AI matching before validation  | Start with weighted scoring; ML later               |
| Ugly UI / default styles               | Invest in dark theme + glassmorphism + neon accents |
| No onboarding flow                     | Guide users through profile setup step-by-step      |
| Launching with 0 projects              | Always seed 5+ real project posts before launch     |
| Deploying and posting link on WhatsApp | Use phased launch strategy (Beta → Soft → Open)     |
| No security rules                      | Always set up NextAuth middleware + API auth checks |
| Free-text skill input                  | Use standardized skill tags from a curated list     |
| No mobile optimization                 | Build mobile-first per Section 16; test on real devices at all breakpoints |
| Ignoring performance                   | Test LCP, 60fps animations on low-end devices       |

---

## 22. FAQ

**Q: Can I use this with a different database?**  
A: Yes! Prisma supports PostgreSQL, MySQL, SQLite, MongoDB, and CockroachDB. Just change the `provider` in `schema.prisma` and update `DATABASE_URL`. The rest of the code stays the same.

**Q: How do I restrict to college emails only?**  
A: The NextAuth.js `signIn` callback in `src/lib/auth.ts` checks `user.email.endsWith('@yourcollege.edu')`. If it doesn't match, the sign-in is blocked automatically.

**Q: How many users can the free tier handle?**  
A: Neon free tier: 0.5 GB storage, 190 compute hours/month. Supabase free: 500 MB, 50K monthly active users. Both are more than sufficient for a campus of 500+ active users.

**Q: Can I deploy the landing page separately?**  
A: Yes. Deploy the animated landing page to Vercel (free) and point `DATABASE_URL` to your PostgreSQL instance. The landing page only uses mock data anyway.

**Q: What if nobody uses it?**  
A: Pre-seed with real data, recruit founding members personally, and tie launches to hackathon events. The product must never launch empty.

**Q: How do I add new skills to the system?**  
A: Update `src/lib/constants.ts` where the master skill list is maintained. All skill selectors pull from this list.

---

## Appendix A: Prisma Seed Script

> Run with `npx prisma db seed`. Add to `package.json`: `"prisma": { "seed": "ts-node --compiler-options {\"module\":\"CommonJS\"} prisma/seed.ts" }`

```typescript
// prisma/seed.ts
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // ⭐ Prisma creates users with nested relations in one query
  const priya = await prisma.user.create({
    data: {
      name: 'Priya Sharma',
      email: 'priya@college.edu',
      headline: 'Frontend dev • Sem 5 CSE • React lover',
      semester: 5,
      department: 'CSE',
      bio: 'Frontend enthusiast building beautiful UIs. Love hackathons and startup culture.',
      roles: ['Frontend', 'UI/UX'],
      availabilityHours: 15,
      lookingFor: 'BOTH',
      profileVisibility: 'CAMPUS',
      isFoundingMember: true,
      isProfileComplete: true,
      skills: {
        create: [
          { name: 'React', level: 3 },
          { name: 'Tailwind CSS', level: 4 },
          { name: 'JavaScript', level: 4 },
        ],
      },
      interests: {
        create: [{ name: 'AI' }, { name: 'SaaS' }],
      },
      socialLinks: {
        create: [
          { platform: 'GITHUB', url: 'https://github.com/priyasharma', isVisible: true },
          { platform: 'LINKEDIN', url: 'https://linkedin.com/in/priyasharma', isVisible: true },
          { platform: 'PORTFOLIO', url: 'https://priya.dev', isVisible: true },
        ],
      },
    },
  });

  const arjun = await prisma.user.create({
    data: {
      name: 'Arjun Rao',
      email: 'arjun@college.edu',
      headline: 'Backend engineer • Node.js & PostgreSQL',
      semester: 3,
      department: 'IT',
      bio: 'Backend developer passionate about scalable systems. Hackathon finalist ×3.',
      roles: ['Backend', 'DevOps'],
      availabilityHours: 20,
      lookingFor: 'PROJECTS',
      profileVisibility: 'CAMPUS',
      isFoundingMember: true,
      isProfileComplete: true,
      skills: {
        create: [
          { name: 'Node.js', level: 4 },
          { name: 'PostgreSQL', level: 3 },
          { name: 'Express', level: 3 },
        ],
      },
      interests: {
        create: [{ name: 'Hackathons' }, { name: 'Backend Architecture' }],
      },
      socialLinks: {
        create: [
          { platform: 'GITHUB', url: 'https://github.com/arjunrao', isVisible: true },
          { platform: 'X', url: 'https://x.com/arjunrao', isVisible: true },
        ],
      },
    },
  });

  const sneha = await prisma.user.create({
    data: {
      name: 'Sneha Patil',
      email: 'sneha@college.edu',
      headline: 'ML engineer • Python & TensorFlow',
      semester: 5,
      department: 'CSE',
      bio: 'ML engineer who loves solving real problems with data. Published 2 papers.',
      roles: ['ML', 'Backend'],
      availabilityHours: 10,
      lookingFor: 'TEAMMATES',
      profileVisibility: 'CAMPUS',
      isFoundingMember: true,
      isProfileComplete: true,
      skills: {
        create: [
          { name: 'Python', level: 5 },
          { name: 'TensorFlow', level: 3 },
          { name: 'Flask', level: 4 },
        ],
      },
      interests: {
        create: [{ name: 'Machine Learning' }, { name: 'Data Science' }],
      },
      socialLinks: {
        create: [
          { platform: 'GITHUB', url: 'https://github.com/snehapatil', isVisible: true },
          { platform: 'LINKEDIN', url: 'https://linkedin.com/in/snehapatil', isVisible: true },
        ],
      },
    },
  });

  // Seed projects
  const project1 = await prisma.project.create({
    data: {
      title: 'Building a SaaS Dashboard',
      description: 'Need help building a modern analytics dashboard for student startups.',
      createdById: priya.id,
      desiredRoles: ['Backend', 'Full-stack'],
      requiredSkills: {
        create: [
          { name: 'React', weight: 3 },
          { name: 'Node.js', weight: 3 },
          { name: 'PostgreSQL', weight: 2 },
        ],
      },
    },
  });

  const project2 = await prisma.project.create({
    data: {
      title: 'AI Study Buddy App',
      description: 'Building an AI-powered study companion. Need ML and frontend skills.',
      createdById: sneha.id,
      desiredRoles: ['Frontend', 'ML'],
      requiredSkills: {
        create: [
          { name: 'Python', weight: 3 },
          { name: 'TensorFlow', weight: 3 },
          { name: 'React', weight: 2 },
        ],
      },
    },
  });

  // Seed application
  await prisma.projectApplicant.create({
    data: {
      projectId: project1.id,
      userId: arjun.id,
      note: "I've built REST APIs at scale. Would love to help with the backend.",
      status: 'PENDING',
    },
  });

  // Seed bookmarks
  await prisma.bookmark.createMany({
    data: [
      { userId: priya.id, targetType: 'USER', targetId: sneha.id },
      { userId: arjun.id, targetType: 'PROJECT', targetId: project2.id },
    ],
  });

  // Seed notification
  await prisma.notification.create({
    data: {
      userId: priya.id,
      type: 'APPLICATION_RECEIVED',
      payload: { projectId: project1.id, applicantName: 'Arjun Rao', applicantId: arjun.id },
    },
  });

  console.log('✅ Seed data created successfully');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
```

---

## Appendix B: Standardized Skill Tags

```typescript
// src/lib/constants.ts

export const SKILL_TAGS = [
  // Frontend
  "React",
  "Next.js",
  "Vue.js",
  "Angular",
  "Svelte",
  "HTML/CSS",
  "Tailwind CSS",
  "JavaScript",
  "TypeScript",

  // Backend
  "Node.js",
  "Express",
  "Django",
  "Flask",
  "Spring Boot",
  "FastAPI",
  "Go",
  "Rust",

  // Mobile
  "React Native",
  "Flutter",
  "Swift",
  "Kotlin",

  // Database
  "Firebase",
  "MongoDB",
  "PostgreSQL",
  "MySQL",
  "Redis",
  "Supabase",

  // AI/ML
  "Python",
  "TensorFlow",
  "PyTorch",
  "scikit-learn",
  "OpenAI API",
  "LangChain",

  // DevOps
  "Docker",
  "Kubernetes",
  "AWS",
  "GCP",
  "Azure",
  "CI/CD",
  "Linux",

  // Design
  "Figma",
  "UI/UX",
  "Adobe XD",
  "Canva",

  // Languages
  "Java",
  "C++",
  "C#",
  "PHP",
  "Ruby",

  // Other
  "Git",
  "GraphQL",
  "REST API",
  "WebSockets",
  "Blockchain",
  "IoT",
] as const;

export const DEPARTMENTS = [
  "CSE",
  "IT",
  "ECE",
  "EE",
  "ME",
  "CE",
  "BioTech",
  "MBA",
] as const;

export const SEMESTERS = [1, 2, 3, 4, 5, 6, 7, 8] as const;

export const ROLE_TAGS = [
  "Frontend",
  "Backend",
  "Full-stack",
  "UI/UX",
  "Mobile",
  "ML",
  "DevOps",
  "PM",
] as const;

export const SOCIAL_PLATFORMS = [
  "GITHUB",
  "LINKEDIN",
  "X",
  "PORTFOLIO",
  "OTHER",
] as const;

export const SOCIAL_PLATFORM_META = {
  GITHUB: { label: "GitHub", icon: "github", placeholder: "https://github.com/username" },
  LINKEDIN: { label: "LinkedIn", icon: "linkedin", placeholder: "https://linkedin.com/in/username" },
  X: { label: "X (Twitter)", icon: "twitter", placeholder: "https://x.com/username" },
  PORTFOLIO: { label: "Portfolio", icon: "globe", placeholder: "https://yoursite.dev" },
  OTHER: { label: "Other", icon: "link", placeholder: "https://..." },
} as const;

export const LOOKING_FOR_OPTIONS = [
  "TEAMMATES",
  "PROJECTS",
  "BOTH",
] as const;

export const INTEREST_TAGS = [
  "AI",
  "SaaS",
  "Hackathons",
  "Open Source",
  "Startups",
  "Machine Learning",
  "Data Science",
  "Web3",
  "Blockchain",
  "Game Dev",
  "Mobile Apps",
  "Cloud Computing",
  "Cybersecurity",
  "IoT",
  "AR/VR",
  "Product Design",
  "Backend Architecture",
  "DevOps",
  "Creative Coding",
  "Competitive Programming",
] as const;
```

---

## Appendix C: SEO Meta Tags

```tsx
// src/app/layout.tsx
export const metadata: Metadata = {
  title: "MergeMe — Find Your Perfect Project Teammate on Campus",
  description:
    "Campus-only builder directory & Help Wanted board. Match by skills, roles, semester, and department. No good project idea dies because of team mismatch.",
  keywords: [
    "team finder",
    "hackathon",
    "developer matching",
    "campus",
    "student projects",
    "find teammates",
    "project collaboration",
  ],
  openGraph: {
    title: "MergeMe — Find Your Perfect Project Teammate on Campus",
    description: "Campus-only builder directory. Browse profiles, discover projects, apply in one click.",
    url: "https://mergeme.vercel.app",
    siteName: "MergeMe",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MergeMe — Find Your Dev Teammate",
    description:
      "Campus-only builder directory. Browse profiles, discover projects, apply in one click.",
  },
};
```

---

> **Document authored:** February 28, 2026  
> **Project status:** Pre-development  
> **Stack:** Next.js 14+ · Prisma ORM · PostgreSQL · NextAuth.js · Tailwind CSS · Framer Motion  
> **Next action:** Begin Week 1 — Setup Next.js + Prisma + PostgreSQL + NextAuth.js

---

_Built with ❤️ for students who refuse to let their best ideas die._
