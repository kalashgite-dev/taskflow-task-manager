# TaskFlow — Full-Stack Task Management Application

TaskFlow is a full-stack task manager with secure accounts, deadlines, priorities, live progress tracking and a progress dashboard.

**Author:** Kalash Gite · © 2026 Kalash Gite. All rights reserved.

## What it does

- Register and sign in with scrypt-hashed passwords and HttpOnly, database-backed sessions.
- Create, edit and delete tasks with a title, description, category, priority, deadline and progress.
- Update progress with a slider; status (To do, In progress, Done) updates automatically.
- See live countdowns and overdue warnings for deadlines.
- Search, filter by status or overdue, and sort by deadline, priority, progress or newest.
- Track overall completion with a progress ring, stat cards and an "Up next" list.
- Every API request is scoped to the signed-in user, so each user sees only their own tasks.
- Read the built-in legal pages: Terms of Service, Privacy Policy, Cookies Policy and Contact Us.

## Screenshots

These screenshots come from the real TaskFlow app UI.

### Landing page

![TaskFlow landing page](docs/screenshots/landing.webp)

### Task dashboard

![TaskFlow dashboard with tasks, stats and progress ring](docs/screenshots/dashboard.webp)

### Create a task

![New task modal in TaskFlow](docs/screenshots/new-task.webp)

### Sign in

![TaskFlow sign in page](docs/screenshots/login.webp)

### Create account

![TaskFlow create account page](docs/screenshots/register.webp)

## Architecture

```text
Browser (Next.js App Router + React client components)
      │  fetch /api/...
      ▼
Next.js Route Handlers (auth + tasks REST API)
      │  session cookie ──► SHA-256 hash lookup in sessions table
      ▼
Drizzle ORM ──► PostgreSQL (users, sessions, tasks)
```

| Path | Purpose |
| --- | --- |
| `src/app/page.tsx` | Landing page with features and stack |
| `src/app/login/page.tsx` | Sign-in page |
| `src/app/register/page.tsx` | Registration page |
| `src/app/dashboard/page.tsx` | Signed-in task dashboard |
| `src/app/terms/page.tsx` | Terms of Service |
| `src/app/privacy/page.tsx` | Privacy Policy |
| `src/app/cookies/page.tsx` | Cookies Policy |
| `src/app/contact/page.tsx` | Contact Us |
| `src/app/api/auth/register/route.ts` | Create an account and start a session |
| `src/app/api/auth/login/route.ts` | Verify credentials and start a session |
| `src/app/api/auth/logout/route.ts` | End the session and clear the cookie |
| `src/app/api/auth/me/route.ts` | Return the signed-in user |
| `src/app/api/tasks/route.ts` | List and create tasks for the signed-in user |
| `src/app/api/tasks/[id]/route.ts` | Update or delete one task |
| `src/app/api/health/route.ts` | Database connectivity check |
| `src/db/schema.ts` | `users`, `sessions` and `tasks` tables |
| `src/lib/auth.ts` | Password hashing, session create/destroy and current-user lookup |
| `src/lib/tasks.ts` | Task input validation and status/progress rules |
| `src/lib/serialize.ts` | Convert database rows to API DTOs |
| `src/components/Dashboard.tsx` | Dashboard UI, filters, stats and optimistic updates |
| `src/components/TaskModal.tsx` | Create and edit task modal |
| `src/components/LegalPage.tsx` | Shared layout for legal pages |
| `src/components/Footer.tsx` | Legal links and copyright notice |

## Tech stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, PostgreSQL, Drizzle ORM, Node.js `scrypt` password hashing.

## Run locally

**Requirements:** Node.js 20.9+ and PostgreSQL 14+ (or Docker for the included database service).

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create your environment file:

   ```bash
   cp .env.example .env
   ```

3. Start PostgreSQL. With Docker:

   ```bash
   docker compose up -d db
   ```

   Or use an existing PostgreSQL database and set `DATABASE_URL` in `.env`. If you use a different URL, update `drizzle.config.json` to match.

4. Create the database tables:

   ```bash
   npx drizzle-kit push
   ```

5. Start the app:

   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000), create an account and start adding tasks.

### Environment variables

| Variable | Required | Default | Purpose |
| --- | --- | --- | --- |
| `DATABASE_URL` | Yes | — | PostgreSQL connection string used by the app. |
| `COOKIE_SECURE` | No | `false` | Set to `true` when served over HTTPS so the session cookie is marked Secure. |

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm run build` | Create a production build. |
| `npm run start` | Start the production server after a build. |
| `npm run lint` | Run ESLint. |
| `npm run typecheck` | Run the TypeScript compiler without emitting files. |

## API routes

| Method | Route | Purpose |
| --- | --- | --- |
| `GET` | `/api/health` | Database connectivity check. |
| `POST` | `/api/auth/register` | Create an account with `{ name, email, password }` and start a session. |
| `POST` | `/api/auth/login` | Sign in with `{ email, password }`. |
| `POST` | `/api/auth/logout` | End the current session. |
| `GET` | `/api/auth/me` | Return the signed-in user, or 401. |
| `GET` | `/api/tasks` | List the signed-in user's tasks. |
| `POST` | `/api/tasks` | Create a task. |
| `PATCH` | `/api/tasks/:id` | Update a task's fields, status or progress. |
| `DELETE` | `/api/tasks/:id` | Delete a task. |

## Security notes

- Passwords are hashed with Node.js `scrypt` and a random per-user salt.
- Session tokens are random 256-bit values. The database stores only their SHA-256 hash.
- The session cookie is `HttpOnly` and `SameSite=Lax`, and it expires after 14 days.
- All task queries include the signed-in user's id, so users cannot read or change other users' tasks.
- Input is validated on the server before it reaches the database.

## Production notes

Before exposing TaskFlow as a public service, add rate limiting on auth routes, password reset and email verification, account deletion from the UI, and database backups. Set `COOKIE_SECURE=true` behind HTTPS.

## Legal

The app includes these pages, linked in the footer:

- [Terms of Service](src/app/terms/page.tsx)
- [Privacy Policy](src/app/privacy/page.tsx)
- [Cookies Policy](src/app/cookies/page.tsx)
- [Contact Us](src/app/contact/page.tsx)

Owner and developer: **Kalash Gite** — kalashgite220@gmail.com

## License

Proprietary — see [LICENSE](LICENSE). All rights reserved by Kalash Gite.
