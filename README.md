# Raha 360 web

Doctor and Admin apps in one Next.js project (App Router, TypeScript, Tailwind).

## Run

```bash
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000  (redirects to /ar)
npm run build && npm run typecheck && npm run lint
```

## Design tokens

Defined once in `src/app/globals.css` (CSS variables, light and dark) and exposed in `tailwind.config.ts`.

| Token      | Value     | Tailwind                                                                     |
| ---------- | --------- | ---------------------------------------------------------------------------- |
| Primary    | `#0861D7` | `bg-primary`, `text-primary-text`                                            |
| Black Text | `#101010` | `text-foreground`                                                            |
| Dark Gray  | `#4F4F4F` | `text-foreground-secondary`                                                  |
| Mid Gray   | `#878686` | `text-foreground-muted` (placeholders, icons, disabled only: 3.6:1 on white) |
| Light Gray | `#F0F0F0` | `bg-muted`                                                                   |
| Light Text | `#FAFAFA` | `text-primary-foreground`                                                    |

Derived (not in the brief): canvas, surface, border, primary hover/soft, success/warning/danger and their soft backgrounds, and all dark-mode values.

## Conventions

- Locales: `ar` (default, RTL) and `en`. Use logical utilities only (`ms-`, `ps-`, `text-start`, `start-0`), never `left`/`right`.
- All user-facing strings live in `messages/<locale>/<namespace>.json`. Add a namespace in `src/i18n/request.ts`.
- Dates, numbers and money go through `src/utils/format.ts` (`useFormatters()` in client components). Western digits, Gregorian calendar, both locales.
- Money from the API is `{ amount, currencyCode }`. Country rules (currency, ID, IBAN, tax) are in `src/config/countries.ts`.
- Admin access is permission-based (`src/config/permissions.ts`). The sidebar is `src/config/nav.admin.ts`, taken from the RBAC screen in the design.
- Later-phase features (`consultations`, `nurses`) are flags in `src/config/features.ts`.
- Components never call `fetch`. Use feature services that call `src/lib/api/http.ts`.

## Auth (phase 1)

Doctor and admin login, forgot password, OTP (UI only) and the admin first-login reset are built against a mock API
(`src/app/api/auth`, on by default in dev). See `CHANGES-phase1.md` for test accounts and how to swap in the real backend.
