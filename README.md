# Ripon Hossain Shuvo - Full Stack Portfolio CMS

A production-ready, full-stack developer portfolio built with Next.js. It combines a responsive public portfolio with a protected admin CMS for managing content, media, messages, and site-level SEO.

[Live site](http://ripon.dev.cv) · [GitHub profile](https://github.com/rhshuvo44)

## Highlights

- Public single-page portfolio with responsive sections, dark mode, motion effects, and SEO metadata.
- Protected `/admin` dashboard for profile, skills, services, projects, experience, education, certifications, testimonials, blog content, site settings, and SEO settings.
- MongoDB-backed content and contact-message inbox; authenticated message replies can be sent through SMTP.
- NextAuth credential-based authentication with JWT sessions and route protection.
- Cloudinary media uploads for durable production storage, with a local `public/uploads` fallback for development.
- Generated `sitemap.xml` and `robots.txt`, with site metadata configurable from the CMS.

## Technology

| Area | Tools |
| --- | --- |
| Framework | Next.js 15 (App Router), React 19, TypeScript |
| Data | MongoDB, Mongoose, Zod |
| Authentication | NextAuth (Credentials provider, JWT sessions) |
| UI | Tailwind CSS, shadcn/ui-style primitives, Radix UI, Framer Motion |
| Content editing | Tiptap, React Hook Form, TanStack Query/Table |
| Media and email | Cloudinary, Nodemailer |

## Requirements

- Node.js 20 LTS
- npm 10 or newer
- A MongoDB database (MongoDB Atlas is suitable for production)

Cloudinary and an SMTP provider are optional for local development, but recommended for production media uploads and message replies.

## Getting Started

1. Clone the repository and install dependencies.

   ```bash
   git clone https://github.com/rhshuvo44/ripon-portfolio.git
   cd ripon-portfolio
   npm install
   ```

2. Create `.env.local` in the project root. Do not commit this file.

   ```dotenv
   # Required
   MONGODB_URI="mongodb+srv://<user>:<password>@<cluster>/<database>?retryWrites=true&w=majority"
   AUTH_SECRET="<generate-a-long-random-secret>"

   # Optional: persistent media uploads (recommended in production)
   CLOUDINARY_CLOUD_NAME=""
   CLOUDINARY_API_KEY=""
   CLOUDINARY_API_SECRET=""

   # Optional: send replies from the admin message inbox
   SMTP_HOST=""
   SMTP_PORT="587"
   SMTP_USER=""
   SMTP_PASS=""
   SMTP_FROM=""

   # Optional: used by the development password-reset response
   AUTH_URL="http://localhost:3000"
   ```

   Generate `AUTH_SECRET` with a cryptographically secure password generator, for example `openssl rand -base64 32`. Never commit, log, or share connection strings, secrets, SMTP passwords, or provider API keys.

3. Seed the database with the starter portfolio data and development admin account.

   ```bash
   npm run db:seed
   ```

   The seed is idempotent for its starter records. The account credentials are defined in [`seed/seed.ts`](seed/seed.ts); change the seeded admin password immediately after the first sign-in and before any production use.

4. Start the development server.

   ```bash
   npm run dev
   ```

   Open `http://localhost:3000` for the public site and `http://localhost:3000/admin/login` for the CMS.

## Environment Variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `MONGODB_URI` | Yes | MongoDB connection string for content, users, and messages. |
| `AUTH_SECRET` | Yes | Secret used by Auth.js/NextAuth to protect JWT sessions. |
| `CLOUDINARY_CLOUD_NAME` | No | Cloudinary account name. |
| `CLOUDINARY_API_KEY` | No | Cloudinary upload API key. |
| `CLOUDINARY_API_SECRET` | No | Cloudinary upload API secret. |
| `SMTP_HOST` | No | SMTP server hostname for message replies. |
| `SMTP_PORT` | No | SMTP server port; port `465` uses a secure connection. |
| `SMTP_USER` | No | SMTP authentication username. |
| `SMTP_PASS` | No | SMTP authentication password or app password. |
| `SMTP_FROM` | No | Sender address used for admin replies. |
| `AUTH_URL` | No | Base URL used by the development password-reset response. |

If Cloudinary is not configured, uploads are written to `public/uploads`. This is convenient locally but is not durable on serverless platforms; configure Cloudinary before deploying.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm run build` | Create a production build. |
| `npm run start` | Run the production server after a successful build. |
| `npm run lint` | Run the configured Next.js ESLint command. |
| `npm run db:seed` | Insert the starter CMS content and admin account. |

Before releasing, run:

```bash
npm run lint
npm run build
```

## Production Deployment

This application uses server-side routes, MongoDB, authentication, uploads, and email. Deploy it to Vercel or another Node.js-compatible host; it is not a static-export application.

### Vercel

1. Import the repository into Vercel and select the project root.
2. Use the default build command, `npm run build`, and the framework-detected Next.js settings.
3. Add the required production environment variables (`MONGODB_URI` and `AUTH_SECRET`) and any Cloudinary/SMTP variables in **Project Settings → Environment Variables**.
4. In MongoDB Atlas, allow the deployment provider to connect. Use a restricted database user and limit network access as tightly as your hosting setup permits.
5. Deploy, then run `npm run db:seed` once against the production database from a trusted environment if the CMS needs starter data.
6. Add the production custom domain in Vercel, configure its DNS records, and update the site URL in the CMS settings so metadata, sitemap, and robots output use the canonical domain.

### Post-deployment checklist

- Confirm the home page, `/admin/login`, and `/sitemap.xml` load over HTTPS.
- Sign in with a non-default admin password and verify protected admin routes redirect when signed out.
- Create a test content item and confirm it appears on the public site.
- Upload a media file and verify it is stored in Cloudinary.
- Submit a contact message and, if SMTP is configured, send a reply from `/admin/messages`.
- Check that `robots.txt` excludes `/admin/` and that no secrets appear in browser code, logs, or the repository.

### GitHub Pages note

The repository contains a GitHub Pages workflow, but GitHub Pages cannot run this application's database-backed API routes or NextAuth server logic. Do not use that workflow for production deployment unless the application is redesigned as a static export.

## Architecture

```text
app/
├── admin/             Protected CMS pages
├── api/               Route handlers for content, auth, uploads, messages, settings, and stats
├── layout.tsx         Root layout and database-driven metadata
├── page.tsx           Public portfolio composition
├── sitemap.ts         Dynamic sitemap
└── robots.ts          Search-engine rules
components/            Public sections, shared UI, and admin components
data/                  Starter data used only by the seed script
hooks/                 Public and admin data-fetching hooks
lib/                   MongoDB, authentication, uploads, email, and API helpers
models/                Mongoose schemas and reusable model behavior
services/              CMS data-access services
seed/seed.ts           Initial content and admin seeding
validators/            Zod request validation
```

Public sections retrieve CMS data through API hooks. The `data/` directory is seed source material, not the live source of truth after deployment; live content is stored in MongoDB and managed in `/admin`.

## Security and Operations

- Admin pages and mutating API routes require an authenticated NextAuth session.
- Middleware redirects unauthenticated `/admin/*` requests to `/admin/login` and sets baseline browser security headers.
- Passwords are hashed with `bcryptjs`; replace the seed account credentials before production use.
- Keep MongoDB, Cloudinary, SMTP, and Auth.js credentials in the host's secret manager or environment-variable settings only.
- Back up the production MongoDB database and rotate secrets if they are exposed.

## Troubleshooting

| Problem | Check |
| --- | --- |
| App cannot connect to data | Verify `MONGODB_URI`, MongoDB user permissions, and Atlas network access. |
| Admin sign-in fails | Ensure the database was seeded, `AUTH_SECRET` is set, and the admin password was changed correctly. |
| Uploads disappear after deploy | Configure all three Cloudinary variables; serverless local disk is not persistent. |
| Replies do not send | Set every `SMTP_*` variable and verify the provider accepts the chosen port and credentials. |
| Build fails in deployment | Confirm Node.js 20, install with `npm ci`, and add the required production variables. |

## Contributing

1. Create a focused branch.
2. Keep changes typed and aligned with the existing App Router, API, and model patterns.
3. Run `npm run lint` and `npm run build` before opening a pull request.
4. Do not commit `.env.local`, credentials, generated uploads, or production data.

## License and Contact

No license file is currently included in this repository. Contact [Ripon Hossain Shuvo](https://github.com/rhshuvo44) before reusing the project outside its intended scope.
