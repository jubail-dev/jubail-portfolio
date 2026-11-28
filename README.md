# Jubail Portfolio — Frontend

A premium, API-driven personal portfolio for Jubail. All visible content (profile, skills, education, experience, achievements, projects, messages, settings and analytics) is fetched from a separate Express/MongoDB backend; the React tree contains no hardcoded portfolio content.

The sibling backend repository is `jubail-portfolio-server`.

## Features

- Public single-page portfolio with hero, about, skills, education, experience, achievements, featured projects and contact
- `/projects` explorer with search, category, technology, sort and load-more
- `/projects/[slug]` detail pages with dynamic metadata, JSON-LD, sharing and previous/next navigation
- Private `/admin` area for projects, skills, education, experience, achievements, profile, messages, settings and analytics
- JWT Bearer authentication with a client-side session guard
- Cream / forest-green design tokens, responsive layout, reduced-motion support and accessible focus/keyboard behaviour
- SEO: generated metadata, canonical URLs, sitemap, robots, Open Graph/Twitter and structured data
- Public read caching (60s revalidate) with uncached admin/auth/contact traffic

## Technology stack

- Next.js 16 (App Router, Cache Components, Partial Prerendering, Turbopack)
- React 19, TypeScript 5, Tailwind CSS 4
- Zod 4 + react-hook-form for validation
- sonner for notifications, lucide-react and react-icons for icons
- Vitest + jsdom + Testing Library for tests

## Architecture

```
src/app/                 Routes, layouts, metadata, sitemap, robots
  layout.tsx             Root layout; public Navbar/Footer wrapped in PublicOnly
  (admin routes)         Nested admin layout with noindex metadata and guard
src/components/
  sections/              Public homepage sections (server components)
  layout/                Navbar, Footer and public-only gate
  portfolio/             Client-side projects explorer and share buttons
  shared/                Buttons, fields, dialogs, toasts, JSON-LD, a11y hook
  admin/                 Client managers, forms, shell and guard
src/lib/
  api/                   Typed API client and per-resource endpoints
  public-data.ts         Best-effort public reads (failures never break pages)
  schemas.ts             Shared Zod schemas
  site-url.ts            Canonical/site URL resolution
  social-links.ts        Profile-first social link resolution
  types.ts               Domain types derived from schemas
```

Data flow: server components call `safeX()` helpers from `src/lib/public-data.ts`; those call the typed API wrappers in `src/lib/api/`. Public reads use `force-cache` with a 60-second revalidate window; admin, login, contact and analytics requests stay `no-store`.

## Setup

1. Node.js 20.19+ (Node 24 recommended) and npm.
2. Install dependencies: `npm install`.
3. Create a gitignored `.env` in this directory:

   | Variable | Purpose | Required |
   | --- | --- | --- |
   | `NEXT_PUBLIC_API_URL` | Base URL of the portfolio backend | Yes (falls back to `http://localhost:5000`) |
   | `NEXT_PUBLIC_SITE_URL` | Public site URL used for canonical/sitemap fallbacks | Recommended in production |

   Never commit real credentials. No private secrets are used by this frontend.

4. Start the backend from `../jubail-portfolio-server`, then run `npm run dev`.
5. Open `http://localhost:3000`.

## Scripts

| Script | Command | Description |
| --- | --- | --- |
| `dev` | `next dev` | Turbopack development server |
| `build` | `next build` | Production build (types + routes + Tailwind) |
| `start` | `next start` | Serve the production build |
| `lint` | `eslint` | ESLint flat config |
| `test` | `vitest run` | Run all unit/component tests once |
| `test:watch` | `vitest` | Watch mode |

Type checking has no dedicated script; run `npx tsc --noEmit`.

## Tests

Vitest with jsdom renders client components and runs pure utility tests. Coverage includes form schemas, URL/social helpers, `FormField` accessibility, project search/category/load-more behaviour and login form validation/submission. External API modules are mocked in component tests; no live backend is needed.

## API overview consumed

Public: `GET /api/profile`, `/api/settings`, `/api/skills`, `/api/education`, `/api/experience`, `/api/achievements`, `/api/projects`, `/api/projects/{slug}`, `/api/featured-projects`; `POST /api/contact` and `/api/analytics/*`.

Admin (Bearer token required): `/api/admin/*` for projects, profile, skills, education, experience, achievements, settings, messages, analytics and uploads; `POST /api/auth/login`.

Every response uses `{ success, message, data }`.

## Deployment

Deploy to Vercel (or any Next.js 16 host) with `NEXT_PUBLIC_API_URL` and `NEXT_PUBLIC_SITE_URL` configured. The backend must be reachable at build time because public reads are cached during prerendering; failed reads are caught and rendered as fallbacks. Admin routes are `noindex`, disallowed in robots and excluded from the sitemap.

`PORTFOLIO_REQUIREMENTS.md` is the original product specification.
