# 10 · Technical decisions

Each decision records what was chosen, why, what was rejected, and when to revisit it.
All of these are already implemented in the code from the earlier phase 0 and phase 1 deliveries,
except where marked **new**.

## ADR-01 · Next.js App Router, one app for both doctor and admin

**Chosen.** A single Next.js project with four route groups:
`(doctor-public)`, `(doctor-app)`, `(admin-public)`, `(admin-app)`.

**Why.** The two apps share components, formatting, i18n, the HTTP client and the auth library.
Separate cookies and layouts keep them isolated at runtime.

**Rejected.** Two repositories or a monorepo with two apps: doubles tooling for no isolation benefit that cookies and guards don't already give.

**Revisit when** admin needs a different deployment domain or release cadence.

## ADR-02 · Locale in the URL, Arabic default, next-intl

**Chosen.** `localePrefix: 'always'`, locales `ar` and `en`, default `ar`. Messages are split by namespace
(`common`, `auth`, `errors`, `validation`) and merged in `src/i18n/request.ts`. `<html lang dir>` is set per locale.
The middleware composes next-intl first, then the auth gate.

**Why.** Shareable, crawlable URLs; no flash of the wrong direction; works in server components.

**Rejected.** Cookie-only locale (not shareable, breaks caching), `react-i18next` (weaker App Router support).

**Gotchas.** In Next 15, `params` and `searchParams` are Promises. The next-intl `redirect` needs `{ href, locale }`.

## ADR-03 · Tailwind with RGB-triplet CSS variables

**Chosen.** Colours are CSS variables holding space-separated RGB (`--auth-primary: 8 110 215`),
exposed in Tailwind as `rgb(var(--x) / <alpha-value>)`. This allows `bg-auth-primary/10` for the 10% tint.
Pixel-exact values that appear once (`h-[42px]`, `ps-[41px]`) use arbitrary values rather than inventing a scale.
Logical properties only (`ps-`, `pe-`, `start-`, `end-`, `text-start`) so RTL needs no overrides.

**Why.** Exact Figma match with no rounding, and one place to change a colour.

**Rejected.** Tailwind 4 (migration risk with next-intl and shadcn-style tooling not needed here), CSS-in-JS (runtime cost, RSC friction), installing shadcn/ui wholesale (the auth screens need five bespoke variants; we hand-write small cva components).

## ADR-04 · The auth palette is scoped (default for D1 and D2) **new**

**Chosen.** The measured Figma palette lives under `--auth-*` and Tailwind `colors.auth.*`.
The phase 0 product tokens (`--primary` and friends, from the brief) are untouched.

**Why.** The brief's tokens differ from the Figma frames (see [00](00-design-tokens.md#brief-tokens-vs-figma)).
Scoping gives an exact match on the six screens without silently changing everything else, and it is reversible.

**Consequence.** Two blues exist in the codebase until the dashboard frames are read.
**Revisit in the doctor-core phase:** if those frames also use `#086ED7`, promote the auth palette to the global tokens and delete the duplicates.

**Auth screens are light-only.** `--auth-*` values are not overridden in `.dark`, and the auth layouts set their own backgrounds.

## ADR-05 · Self-hosted variable fonts via Fontsource

**Chosen.** `@fontsource-variable/cairo` and `@fontsource-variable/inter`, imported in the locale layout.
Tailwind families: `font-sans` (Cairo) and `font-numeral` (Inter).

**Why.** `next/font/google` downloads at build time, which fails in restricted CI. Fontsource ships the files in `node_modules`, serves them from the same origin, and includes the Arabic subset.

**Rule.** Inter is for numerals only: the OTP timer, the masked phone number, the password dots on the reset screen.

## ADR-06 · React Hook Form with Zod, messages are keys

**Chosen.** One Zod schema per form in `src/features/auth/schemas.ts`. Schema messages are **keys** (`required`, `passwordRules`),
translated in the component through the `validation` namespace. Validation runs on submit first, then on change.

**Why.** Schemas stay language-free and reusable on the server; the same key works in both languages.

**Rejected.** Hard-coded messages in schemas; uncontrolled forms without a resolver.

## ADR-07 · TanStack Query for mutations only

**Chosen.** Login, logout, forgot and reset are `useMutation` hooks in `src/features/auth/hooks/use-auth.ts`.
Components never call `fetch`; they call a hook, which calls a service, which calls `src/lib/api/http.ts`.
The query defaults (30s stale time, no refetch on focus, no retry on 4xx) apply from later phases.

**Why.** The same layering carries into every feature, so a backend change touches only the service.

**Rule.** The session is **not** stored in the query cache.

## ADR-08 · Session is read on the server and passed down

**Chosen.** Layouts call `requireDoctor()` or `requireAdmin()`, which read the cookie on the server.
The user is handed to client components through `SessionProvider`, read with `useSession()`, `useCan()` and `<Can>`.
Zustand holds only UI state (sidebar).

**Why.** No flash of unauthenticated UI, no token in JavaScript, and permissions stay consistent with the server.

**Rejected.** Storing the user in localStorage or Zustand (stale, readable by scripts).

## ADR-09 · Two-layer access control, httpOnly cookies

**Chosen.**

1. **Middleware (coarse).** Only checks that the app's session cookie exists, then redirects to login with `?next=` or to the app home. It cannot judge roles because the real cookie is opaque.
2. **Server layouts (fine).** Ask the backend who the cookie belongs to (`getSession`), enforce the first-login reset, and check permissions.

Separate cookies (`raha_doctor_session`, `raha_admin_session`), `HttpOnly`, `Secure` in production, `SameSite=Lax`.
Layouts that depend on the cookie export `dynamic = 'force-dynamic'`.

**Why.** Defence in depth with no JWT parsing in the edge runtime. The backend remains the real authority.

**Rejected.** NextAuth/Auth.js (the backend owns identity and the mock contract is simple); JWT in localStorage (XSS exposure).

**Gotcha.** The build summary marks these routes as `●` (static). They are served per request, which is verified by the e2e tests.

## ADR-10 · Mock API as Next route handlers, not MSW

**Chosen.** `src/app/api/auth/**` implements the API contract in [07](07-behavior-and-flows.md#api-contract).
`MOCK_API` defaults on in development and off in production.

**Why.** The session lookup runs on the server, where MSW's browser worker cannot intercept it. Route handlers serve browser and server requests identically and set real cookies.

**Consequences.** The mock cookie is unsigned base64 JSON, for development only. Delete `src/app/api/auth/**` and `src/lib/auth/mock*.ts` when the backend is wired.

## ADR-11 · Permission-based RBAC, feature flags for later phases

**Chosen.** Roles are presets over a flat permission list (`src/config/permissions.ts`). Navigation is data (`nav.admin.ts`)
filtered by `visibleNav(items, permissions)`. The RBAC Sidebar frame is the source of truth.
`src/config/features.ts` hides `nurses` and `consultations`.

**Why.** Super Admin edits permissions per member, so checks must read permissions, never role names.

## ADR-12 · Errors are codes, never prose

**Chosen.** The API returns `{ code }`. The client throws `ApiError(status, code)`. `FormError` maps the code to
`errors.<code>` and falls back to `errors.generic`. A 401 while signed in triggers the registered handler, which returns the user to login.

**Why.** One backend response serves both languages.

## ADR-13 · Security baseline

| Control             | Implementation                                                                             |
| ------------------- | ------------------------------------------------------------------------------------------ |
| Open redirect       | `safeNext` allows only the same app prefix and rejects `//`, `\`, `:`                      |
| Account enumeration | Same error for unknown user and wrong password; forgot-password returns 204 always         |
| Cookies             | `HttpOnly`, `Secure` (prod), `SameSite=Lax`, 8h in the mock                                |
| Headers             | `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy` in `next.config.ts`   |
| Passwords           | Rules enforced on the client for feedback and again on the server; never trimmed or logged |
| Autofill            | `autocomplete` set to `username`, `current-password`, `new-password`, `one-time-code`      |
| PII                 | No phone or email in URLs; OTP targets are masked placeholders                             |

**Not in phase 1 (backend or hardening phase):** rate limiting and lockout, CSRF tokens for non-GET requests, a Content-Security-Policy (needs nonces with Next), and cookie signing.

## ADR-14 · Accessibility baseline

`FormField` wires label, `aria-invalid` and `aria-describedby`. Errors use `role="alert"`. Toggles carry `aria-label` and `aria-pressed`.
The OTP is a labelled group, each box named. Visible focus ring on every control. Minimum 40 × 40 touch targets. `prefers-reduced-motion` respected.

## ADR-15 · Formatting

Dates, numbers and money go through `src/utils/format.ts`: Western digits and the Gregorian calendar in both languages,
`AM/PM` in capitals in English. `Intl` currency output uses a **non-breaking space**, so tests normalise it.

## ADR-16 · Tooling

ESLint 9 flat config through `FlatCompat` (`next lint` is deprecated, so the script is `eslint .`; `next-env.d.ts` is ignored).
Prettier with the Tailwind plugin. `npm run check` = typecheck + lint + unit tests.

## ADR-17 · Testing strategy **new**

Four layers: unit (Vitest) for pure logic, end-to-end (Playwright) for flows, a layout spec that asserts the Figma measurements, and visual screenshots against the Figma exports.
The layout spec uses soft assertions, so one run lists every gap, and it finds the centred card structurally so it works before and after the redesign.
Component-level tests are deferred. Details in [12](12-testing-and-environments.md).

**Rejected.** Cypress and Jest: Playwright covers cross-browser, traces and visual comparison in one tool.

## Defaults applied to the open decisions

Answer these in the README. Until then the plan proceeds with the defaults below, each reversible.

| #   | Decision                   | Default applied                                                                       | To change                                    |
| --- | -------------------------- | ------------------------------------------------------------------------------------- | -------------------------------------------- |
| D1  | Primary blue               | `#086ED7` on the six auth screens (Figma)                                             | Change one variable, `--auth-primary`        |
| D2  | Palette                    | Measured palette, scoped under `--auth-*`                                             | Promote to global tokens (ADR-04)            |
| D3  | Language and theme toggles | **Removed** from auth screens to match the design; components kept for the app shells | Re-add inside `AuthShell`                    |
| D4  | Admin forgot-password page | Reuse the doctor form in a card                                                       | Replace when design provides a frame         |
| D5  | Empty hero pattern         | Ship without it                                                                       | Add the asset behind the hero at 10% opacity |

## Assumptions and constraints

- The backend is not finished. The contract in [07](07-behavior-and-flows.md#api-contract) is a proposal the backend team must confirm.
- OTP is UI only: no endpoints, no verification, lengths 4 (phone) and 5 (email) from the design.
- Figma has no dark, responsive or error states. These are derived and marked as such.
- Nurses and the consultation room are future phases and stay behind flags.
