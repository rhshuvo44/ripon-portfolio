# AGENTS.md — Portfolio (Static Next.js Site)

## Commands

| Command         | Action                         |
| --------------- | ------------------------------ |
| `npm run dev`   | Dev server at `http://localhost:3000` |
| `npm run build` | Build static site to `out/`    |
| `npm run serve` | Preview build via `npx serve out` |
| `npm run lint`  | `next lint` (Next + ESLint)    |

## Deployment (GitHub Pages + Custom Domain)

The site is a fully static Next.js export (`output: "export"`). It auto-deploys to GitHub Pages on every push to `main` via `.github/workflows/deploy.yml`.

### Custom domain — `ripon.dev.cv`

The `public/CNAME` file tells GitHub Pages which domain to serve. If you change domains, update that file.

### Prerequisites (one-time)

1. **GitHub repo**: Go to Settings → Pages → Source → select **GitHub Actions**
2. **Custom domain**: In the same Settings → Pages page, enter your domain under "Custom domain" and click Save (GitHub will verify DNS)
3. **GitHub Pages must be enabled** on the repo

### DNS setup (at your domain registrar)

Create these DNS records pointed at GitHub Pages:

| Type  | Name              | Target                                    |
| ----- | ----------------- | ----------------------------------------- |
| CNAME | `ripon.dev.cv`    | `your-username.github.io`                 |
| A     | `ripon.dev.cv`    | `185.199.108.153`                         |
| A     | `ripon.dev.cv`    | `185.199.109.153`                         |
| A     | `ripon.dev.cv`    | `185.199.110.153`                         |
| A     | `ripon.dev.cv`    | `185.199.111.153`                         |

> The apex domain needs **A records** (the 4 IPs above). A subdomain like `www.ripon.dev.cv` needs a **CNAME** record pointing to `<username>.github.io`. If your domain registrar supports it, an **ALIAS** or **ANAME** record can replace the 4 A records.

Once DNS propagates (5 min–48 hrs), GitHub verifies the domain and enables HTTPS automatically.

### Other hosts (Vercel / Netlify / any static server)

- **Vercel**: `vercel --prod` (auto-detects static export)
- **Netlify**: Drag `out/` to Netlify or set build command `npm run build` + publish dir `out`
- **Any static server**: `npx serve out`

No environment variables, database, or server runtime required.

## Architecture

- **Static site** — exported HTML/CSS/JS, no server runtime.
- **Data** — all content is hardcoded in `src/data/*.ts`, consumed via hooks in `src/hooks/use-data.ts`.
- **Sections** — single-page portfolio at `/` (app/page.tsx): Navbar → Hero → About → Skills → Experience → Projects → Services → Certifications → Testimonials → Contact → Footer.
- **Contact form** — uses [Formspree](https://formspree.io). Set your form ID in `src/components/sections/contact.tsx` (replace `YOUR_FORMSPREE_ID`).

## Content model

Content lives in `src/data/*.ts`. Edit these files to change portfolio content:

| File                     | Content               |
| ------------------------ | --------------------- |
| `src/data/profile.ts`    | Name, bio, socials    |
| `src/data/skills.ts`     | Skills & categories   |
| `src/data/services.ts`   | Services offered      |
| `src/data/projects.ts`   | Portfolio projects    |
| `src/data/experience.ts` | Work experience       |
| `src/data/education.ts`  | Education entries     |
| `src/data/certifications.ts` | Certifications    |
| `src/data/testimonials.ts` | Client testimonials |
| `src/data/seo.ts`        | SEO metadata          |

## Code conventions

- **`"use client"`** required in every interactive component (navbar, sections, theme-provider, ui primitives).
- **Path aliases** (via `tsconfig.json` `@/*`): `@/components`, `@/lib`, `@/hooks`, `@/types`, `@/data`.
- **shadcn/ui** in `components/ui/` — `default` style, `neutral` base color, CSS variables for theming.
- **Tailwind custom colors**: `signal-*` (green), `ink-*` (dark neutrals), `amber-*`.
- **Fonts** self-hosted via `@fontsource`: Fraunces, Inter, JetBrains Mono.
- **Dark mode** via `next-themes`, defaults to dark, `className` strategy.
- Utility `cn(...)` from `lib/utils.ts` wraps `clsx` + `tailwind-merge`.

## Formspree Setup

1. Sign up at [formspree.io](https://formspree.io)
2. Create a new form — you'll get an endpoint like `https://formspree.io/f/xyzabc`
3. Open `src/components/sections/contact.tsx` and replace `YOUR_FORMSPREE_ID` with your form ID
