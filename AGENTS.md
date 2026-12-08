<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AGENTS.md

Frontend-only Next.js 16 portfolio for Jubail in this one repo: public site (`/`, `/projects`, `/projects/[slug]`) plus a JWT-gated `/admin` dashboard (not a separate app). All visible content comes from the separate Express/MongoDB backend repo `jubail-portfolio-server` (sibling checkout at `../jubail-portfolio-server`); the React tree has no hardcoded portfolio content. `PORTFOLIO_REQUIREMENTS.md` is the product spec (featured cap, admin features, SEO targets), not an implementation guide.

## Commands

- `npm run dev` (Turbopack), `npm run build`, `npm run start`, `npm run lint` (flat `eslint.config.mjs`, no args), `npm test` (Vitest run), `npm run test:watch`.
- Type checking: no script — run `npx tsc --noEmit` (tsconfig is already `noEmit`).
- Focus one test: `npx vitest run src/lib/site-url.test.ts`; any file: `npx vitest run <path>`.
- Tests: jsdom + Testing Library, `globals: true`, `@` → `./src` alias, include `src/**/*.test.{ts,tsx}`. Component tests mock API modules, so no live backend is needed.
- Before calling work done: lint → typecheck (`npx tsc --noEmit`) → test (`npm test`) → build (`npm run build`).
- Node.js 20.19+ (Node 24 recommended) and npm. No CI and no formatter are configured.

## Backend & env (highest-signal quirks)

- `.env` is gitignored and locally points at the **live deployed API** (`NEXT_PUBLIC_API_URL=https://jubail-portfolio-server.vercel.app`), not localhost; without it the base falls back to `http://localhost:5000` and public sections silently render empty/fallback content. `NEXT_PUBLIC_SITE_URL` is optional; in `src/lib/site-url.ts` saved `settings.seoDefaults.canonicalUrl` wins over it, and canonical bases never fall back to localhost (only the metadata/robots/sitemap base does, via `getSiteUrl`, which falls back to `http://localhost:3000`).
- One fetch wrapper: `src/lib/api/client.ts` (`apiRequest`/`uploadFile`). Don't add component-level `fetch` or duplicate env reads. Unwraps `{ success, message, data }`, throws `ApiError` on `success: false`, clears the stored token on 401/403. Default cache: `no-store`; `publicReadOptions` (`force-cache`, 60s revalidate) is passed by the skills/education/experience/achievements/projects/featured-projects reads; public profile/settings stay uncached (root `generateMetadata` wraps settings in `"use cache"` + `cacheLife("minutes")`).
- Public reads via `src/lib/public-data.ts` `safeX()` helpers swallow errors and return `null`/`[]` so a dead API never breaks a page; `safeFeaturedProjects()` caps results at 3. Use these in pages, not raw API functions. Because `cacheComponents` is enabled and public reads use `force-cache`, the backend must be reachable during `npm run build` or prerendered public pages fall back to empty content.
- Endpoints (see `src/lib/api/`, re-exported from `index.ts`): public `GET /api/profile`, `/api/settings`, `/api/skills`, `/api/education`, `/api/experience`, `/api/achievements`, `/api/projects`, `/api/projects/{slug}`, `/api/featured-projects`; `POST /api/contact`, `POST /api/analytics/{visit,project-view,resume-download}`. Admin: `POST /api/auth/login` and `/api/admin/{projects,profile,skills,education,experience,achievements,settings,messages,analytics,upload/*}`. Quirk: `createProject` posts to `/api/projects`, not `/api/admin/projects`.

- Admin auth is a **Bearer JWT in `sessionStorage`** (`src/lib/auth.ts`, key `jubail_admin_token`), not an HttpOnly cookie; expiry is checked client-side via `isTokenExpired`. `AdminGuard` is a client-only UI gate using `useSyncExternalStore` (server snapshot always false; reads storage directly to avoid bouncing a valid session on refresh). Backend `verifyAdmin` is the real authorization boundary — don't add cookie-based logic without a backend change.

- Resume: `profile.resumePDF` via `ResumeLink` rewrites Cloudinary URLs to `fl_attachment` for downloads and fires `trackResumeDownload` once per session. No local `/cv.pdf`; when the API omits it the hero shows "Resume unavailable".

## Structure & conventions

- Routes: `/`, `/projects`, `/projects/[slug]`, custom `not-found.tsx`, and `/admin/{login,dashboard,projects,projects/add,projects/[id]/edit,profile,skills,education,experience,achievements,messages,settings}`. `sitemap.ts` and `robots.ts` are dynamic; robots disallows `/admin`; admin routes are `noindex` and excluded from the sitemap. Admin pages are thin wrappers except `admin/projects/[id]/edit/page.tsx` (`useParams`, client).
- Public chrome is hidden on `/admin` by `PublicOnly` (`src/components/layout/public-only.tsx`, client `usePathname`), which wraps Navbar and Footer in separate `<Suspense>` boundaries in the root layout; Navbar also self-checks.
- Home composes `Hero → About → Skills → Education → Experience → Achievements → FeaturedProjects → Contact` plus `VisitTracker`/`JsonLd` in `src/app/page.tsx`; all `safeX()` calls awaited in one `Promise.all` inside `<Suspense>`. Root `generateMetadata()` uses `"use cache"` + `cacheLife("minutes")` (settings-driven, custom title template); the detail page has async `params`, `generateMetadata()`, and `notFound()` inside `<Suspense>`. Keep `LayoutProps<"/">` — a Next-generated global type.
- Components live in `src/components/{sections,layout,portfolio,shared,admin}/`. `sections/*` and `layout/*` default-export; `shared/*` (via `shared/index.ts`) and admin components are named exports. Use the `@/*` alias (`./src/*`). `portfolio/` holds `projects-explorer.tsx` (client search/filter/sort/load-more), `share-buttons.tsx`, and `project-screenshot-gallery.tsx` (client zoom/drag preview) — don't recreate the deleted section files there.
- Client components: `layout/navbar.tsx`, `layout/public-only.tsx`, `sections/contact.tsx` (react-hook-form + zod → `POST /api/contact`), all `shared/*` (incl. `analytics-trackers.tsx` with `VisitTracker`/`ProjectViewTracker`/`ResumeLink`), `portfolio/*`, and admin managers/forms/guards. `layout/footer.tsx` and most sections are async server components. `typewriter-effect` is an unused leftover dependency.
- Theme: source of truth is `@theme inline` in `src/app/globals.css` (semantic tokens — background, foreground, surface, primary, accent, accent-bright, accent-soft, sage, highlight, border, focus-ring, success/warning/destructive/info, dark-surface — plus legacy aliases `--color-ink`, `--color-surface-raised`, `--color-line`, `--color-line-strong`, `--color-muted`, `--color-charcoal`). Utilities in use: `bg-ink`, `text-accent`, `text-muted`, `border-line`. Manrope + Geist Mono via `next/font/google` in `src/app/layout.tsx`. Reduced-motion CSS lives in `globals.css`. Note: `src/components/layout/footer.tsx` hardcodes hex colors instead of theme tokens — not the source of truth.
- `next.config.ts`: `cacheComponents: true`, `partialPrefetching: true`, `reactCompiler: true`, `experimental.agentFeedback: true`, Tailwind v4 via a Turbopack loader rule (no `tailwind.config.*`), security headers, and `images.remotePatterns` allowing only `res.cloudinary.com` (other external hosts break `next/image`). Under Cache Components, async data access and `usePathname()` must sit inside `<Suspense>` to stream. Don't add `useMemo`, `useCallback`, or `React.memo`.

## Verification baseline (2026-12-08; re-check before blaming your change)

- `npm run lint`: passes, 0 errors.
- `npx tsc --noEmit`: passes.
- `npm test`: 7 files / 20 tests pass; no live backend needed.
- `npm run build`: passes; public/admin routes partially prerender, `/robots.txt` and `/sitemap.xml` are dynamic, most routes revalidate 1m.
