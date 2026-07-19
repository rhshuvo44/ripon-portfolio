# Ripon Hossain Shuvo — Portfolio

A fast, fully static portfolio site built with Next.js. No database, no server — just HTML, CSS, and JS deployed to GitHub Pages with a custom domain.

[Live site](http://ripon.dev.cv) · [GitHub profile](https://github.com/rhshuvo44)

## Sections

Single-page portfolio: Navbar → Hero → About → Skills → Experience → Projects → Services → Certifications → Testimonials → Contact → Footer.

## Tech Stack

| Area     | Tools |
| -------- | ----- |
| Framework | Next.js 15 (App Router, static export), React 19, TypeScript |
| Styling  | Tailwind CSS, shadcn/ui primitives, Framer Motion |
| Icons    | Lucide React, React Icons |
| Carousel | Swiper |
| Theme    | next-themes (dark default) |
| Contact  | Formspree |

## Getting Started

```bash
npm install
npm run dev       # dev server at http://localhost:3000
```

## Editing Content

All content is in `src/data/*.ts`. Edit these files to update your portfolio:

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

## Contact Form

The contact form uses [Formspree](https://formspree.io). To set it up:

1. Sign up at formspree.io and create a new form
2. Open `src/components/sections/contact.tsx` and replace the form endpoint with yours
3. In Formspree's dashboard, set the forwarding email to where you want messages sent

## Build & Preview

```bash
npm run build     # exports static site to out/
npm run serve     # preview the build locally
```

## Deploy

The site auto-deploys to GitHub Pages on every push to `main` via `.github/workflows/deploy.yml`.

### One-time setup

1. **GitHub repo**: Settings → Pages → Source → **GitHub Actions**
2. **Custom domain**: Settings → Pages → enter your domain → Save
3. **DNS**: Add these records at your domain registrar:

| Type  | Name              | Target                                    |
| ----- | ----------------- | ----------------------------------------- |
| A     | `@`               | `185.199.108.153`                         |
| A     | `@`               | `185.199.109.153`                         |
| A     | `@`               | `185.199.110.153`                         |
| A     | `@`               | `185.199.111.153`                         |
| CNAME | `www`             | `your-username.github.io`                 |

### Deploy elsewhere

- **Vercel / Netlify**: Point at the repo, build command `npm run build`, publish dir `out/`
- **Any static server**: `npx serve out`

## Commands

| Command         | Action                     |
| --------------- | -------------------------- |
| `npm run dev`   | Start dev server           |
| `npm run build` | Build static site to `out/` |
| `npm run serve` | Preview the build          |
| `npm run lint`  | Run Next.js ESLint         |

## License

Contact [Ripon Hossain Shuvo](https://github.com/rhshuvo44) before reusing.
