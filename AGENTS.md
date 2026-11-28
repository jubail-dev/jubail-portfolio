<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AGENTS.md

Portfolio for Jubail: public site (`/`, `/projects`, `/projects/[slug]`) **and** a JWT-gated `/admin` dashboard in this same repo (not a separate app). All visible content comes from the backend API; no tests, no CI, no formatter. `PORTFOLIO_REQUIREMENTS.md` is the product spec (featured-project cap, admin features, SEO targets), not an implementation guide.

## Commands

- `npm run dev` (Turbopack), `npm run build`, `npm run lint` (`eslint.config.mjs`, run with no args), `npx tsc --noEmit` — there is **no** `typecheck` script; tsconfig is already `noEmit`.
- Before calling work done: lint, typecheck, build. Expect the lint failures listed in the baseline below; do not mistake them for regressions.

## Backend & env (highest-signal quirks)

- `.env` is gitignored; locally it points at the **live deployed API** (`NEXT_PUBLIC_API_URL=https://jubail-portfolio-server.vercel.app`), not localhost. Without `.env` the API base falls back to `http://localhost:5000` and public sections silently render empty/fallback content. `NEXT_PUBLIC_SITE_URL` is optional and only affects canonical/sitemap URLs.
- One fetch wrapper: `src/lib/api/client.ts`. All requests go through `apiRequest`/`uploadFile`; do not add component-level `fetch` or duplicate env reads. It sets `cache: "no-store"`, unwraps `{ success, message, data }` (throws `ApiError` on `success: false`), clears the stored token on 401/403, and `uploadFile` deliberately omits `Content-Type` so the browser sets the multipart boundary.
- Public reads go through `src/lib/public-data.ts` `safeX()` helpers, which swallow errors and return `null`/`[]` so a dead API never breaks a page. `safeFeaturedProjects()` caps results at 3. Use these in pages, not raw API functions.
- Endpoints (see `src/lib/api/`, re-exported from `index.ts`): public `/api/profile`, `/api/skills`, `/api/education`, `/api/experience`, `/api/achievements`, `/api/featured-projects`, `/api/projects`, `/api/projects/{slug}`, `/api/settings`, `POST /api/contact`, and `POST /api/analytics/{visit,project-view,resume-download}`; admin `/api/auth/login` and `/api/admin/{projects,profile,skills,education,experience,achievements,settings,messages,analytics,upload/*}`.
- Admin auth is a **Bearer JWT in `sessionStorage`** (`src/lib/auth.ts`, key `jubail_admin_token`), not an HttpOnly cookie. `AdminGuard` is a client-only UI gate; the backend is the real authorization boundary. Don't introduce cookie-based logic without a backend change.
- Resume view/download use `profile.resumePDF` via `ResumeLink` (which tracks downloads). There is no local `/cv.pdf`; when the API omits it the hero shows "Resume unavailable".

## Structure & conventions

- Routes: `/`, `/projects`, `/projects/[slug]`, and `/admin/{login,dashboard,projects,projects/add,projects/[id]/edit,profile,skills,education,experience,achievements,messages,settings}`. Custom `not-found.tsx`, `sitemap.ts`, `robots.ts` (disallows `/admin`). Admin routes are `noindex` in `src/app/admin/layout.tsx` and hidden from public nav; `Navbar` returns `null` on `/admin` paths, but `Footer` is an async server component with no such guard.
- Home composes `Hero → About → Skills → Education → Experience → Achievements → FeaturedProjects → Contact` plus `VisitTracker` in `page.tsx`; all `safeX()` calls are awaited in one `Promise.all` inside `<Suspense>`. Each page has its own local `<Suspense>`; root layout wraps `Navbar`/`Footer` in separate `<Suspense>` boundaries. Detail page uses async `params` and `notFound()` inside `<Suspense>`; `generateMetadata()` exists there and in root layout (settings-driven, custom title template). Keep `LayoutProps<"/">` — it is a Next-generated global type.
- Components live in `src/components/{sections,layout,portfolio,shared,admin}/`. `sections/*` and `layout/*` are default-exported; `shared/*` and admin components are named exports (via `shared/index.ts`). Import with the `@/*` alias (`./src/*`). `src/components/portfolio/` now holds only `projects-explorer.tsx` (client search/filter/sort/load-more) and `share-buttons.tsx` — do not recreate the deleted section files there.
- Client components: `layout/navbar.tsx`, `sections/contact.tsx` (react-hook-form + zod → `POST /api/contact`), all `shared/*`, both `portfolio/*`, and admin managers/forms/guards; `layout/footer.tsx` and most section components are async server components. Admin route pages are thin wrappers except `admin/projects/[id]/edit/page.tsx`, which uses `useParams` in a client page. `typewriter-effect` is an unused leftover dependency.
- Theme comes from `globals.css` `@theme inline`: light palette (`--color-ink #f6f4ee`, `--color-surface #fffdf8`, `--color-accent #16835f` green, `--color-charcoal #1d2924`) with Manrope + Geist Mono loaded in `layout.tsx`. Use `bg-ink`, `text-accent`, `text-muted`, `border-line`; the `Footer` still hardcodes old dark/amber (`#080808`/`#f5b813`) colors — don't take it as the theme source of truth. Reduced-motion CSS also lives in `globals.css`.
- `next.config.ts`: `cacheComponents: true`, `partialPrefetching: true`, `reactCompiler: true`, `experimental.agentFeedback: true`, Tailwind v4 via a Turbopack loader rule (no `tailwind.config.*`). Under Cache Components, async data access and `usePathname()` must be inside `<Suspense>` to stream. Don't add `useMemo`, `useCallback`, or `React.memo`.

## Verification baseline (2026-11-28; re-check before blaming your change)

- `npx tsc --noEmit` passes.
- `npm run build` passes (20 routes; public/admin routes prerender partially, `/sitemap.xml` is dynamic).
- `npm run lint` fails with 8 pre-existing errors: `react-hooks/set-state-in-effect` at `admin/dashboard/admin-dashboard.tsx:82`, `admin/projects/projects-manager.tsx:54`, `layout/navbar.tsx:29`; and `react/no-unescaped-entities` at `sections/contact.tsx:88,94,108,112,233`.
