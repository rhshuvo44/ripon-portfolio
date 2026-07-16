# AGENTS.md — Portfolio (Next.js 15 + CMS)

## Commands

| Command             | Action                               |
| ------------------- | ------------------------------------ |
| `npm run dev`       | Dev server at `http://ripon.dev.cv/` |
| `npm run build`     | Production build                     |
| `npm run start`     | Start production server              |
| `npm run lint`      | `next lint` (Next + ESLint)          |
| `npx tsc --noEmit`  | TypeScript type-check                |
| `npx prisma generate` | Regenerate Prisma Client           |
| `npx prisma db push`  | Push Prisma schema to MongoDB       |
| `npx prisma studio`   | Open Prisma Studio (GUI DB browser) |
| `npm run db:seed`     | Seed database from `data/*.ts`      |

## Deployment (Vercel)

### Prerequisites (set once)

1. Push repo to GitHub.
2. Import project on [vercel.com/new](https://vercel.com/new).
3. Add these **Environment Variables** in Vercel dashboard (Settings → Environment Variables):

| Variable | Value |
|---|---|
| `DATABASE_URL` | MongoDB connection string |
| `AUTH_SECRET` | JWT secret |
| `AUTH_URL` | `https://<your-domain>` (production URL) |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary name |
| `CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret |
| `SMTP_HOST` / `SMTP_PORT` / `SMTP_USER` / `SMTP_PASS` / `SMTP_FROM` | SMTP config |

4. Run `npm run db:seed` **once** after deploy to create the admin account and seed data (via Vercel CLI or a one-off deployment).

### GitHub Secrets (for CI/CD workflow)

Add these to GitHub repo → Settings → Secrets and variables → Actions:

| Secret | Source |
|---|---|
| `VERCEL_TOKEN` | Vercel Account → Settings → Tokens → Create |
| `VERCEL_ORG_ID` | Vercel dashboard → project → Settings → General → Project ID (the `team_` part) |
| `VERCEL_PROJECT_ID` | Vercel dashboard → project → Settings → General → Project ID |

The workflow at `.github/workflows/deploy.yml` auto-deploys `main` on every push.

### Custom Domain

1. In Vercel dashboard → project → Domains → add your domain.
2. At your DNS registrar, add the records Vercel provides (usually a `CNAME` to `cname.vercel-dns.com`).
3. SSL auto-provisions — no manual setup needed.

## Architecture

- **Hybrid app** — static homepage + dynamic API routes + admin dashboard.
- **Database**: MongoDB via Prisma ORM (`prisma/schema.prisma`).
- **API routes** under `/api/*` using Next.js Route Handlers. JWT auth for mutating endpoints.
- **Admin dashboard** at `/admin/*` — login-protected CRUD for all content.
- **Single-page SPA** on `/` — `app/page.tsx` assembles Navbar → Hero → About → Skills → Experience → Projects → Services → Certifications → Testimonials → Contact → Footer.
- **Nav links** are `#id` hash anchors for smooth scrolling.

## Content model

Data lives in MongoDB, seeded from `data/*.ts` files. The `data/*.ts` files serve as seed source only.

All section components now fetch data via hooks from `hooks/use-data.ts` (wraps `/api/*` endpoints).

Admin CRUD at `/admin/*` for all content types: profile, skills, services, projects, experience, education, certifications, testimonials.

Messages from the contact form are stored in DB and viewable at `/admin/messages`.

## Auth

- Single admin account, seeded via `npm run db:seed`.
- Login at `/admin/login` — credentials: `rhshuvo44@gmail.com` / `admin123` (change in production).
- JWT stored in `localStorage`, sent via `Authorization: Bearer` header.

## Code conventions

- **`"use client"`** required in every interactive component (navbar, sections, admin pages, theme-provider, ui primitives).
- **Path aliases** (via `tsconfig.json` `@/*`): `@/components`, `@/lib`, `@/hooks`, `@/types`, `@/data`.
- **shadcn/ui** in `components/ui/` — `default` style, `neutral` base color, CSS variables for theming.
- **Tailwind custom colors**: `signal-*` (green), `ink-*` (dark neutrals), `amber-*`.
- **Fonts** self-hosted via `@fontsource`: Fraunces, Inter, JetBrains Mono.
- **Dark mode** via `next-themes`, defaults to dark, `className` strategy.
- Utility `cn(...)` from `lib/utils.ts` wraps `clsx` + `tailwind-merge`.

## Key files

| File                             | Purpose                              |
| -------------------------------- | ------------------------------------ |
| `prisma/schema.prisma`           | Database schema (11 models)          |
| `lib/prisma.ts`                  | Singleton Prisma client              |
| `lib/auth.ts`                    | JWT sign/verify helpers              |
| `lib/api-client.ts`              | Public API fetch wrapper             |
| `lib/api-admin.ts`               | Authenticated API fetch wrapper      |
| `lib/auth-context.tsx`           | Admin auth React context             |
| `hooks/use-data.ts`              | Data fetching hooks for each entity  |
| `lib/api-utils.ts`               | Response helpers (ok, created, etc.) |
| `components/admin/crud-page.tsx` | Reusable admin CRUD table + form     |
