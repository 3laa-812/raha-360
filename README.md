# Raha 360 web

Doctor and Admin web applications in one Next.js 15 project (App Router, React 19, TypeScript, Tailwind CSS).

## Scripts

```bash
npm install
cp .env.example .env.local

npm run dev            # http://localhost:3000 (redirects to /ar)
npm run check          # typecheck + lint + unit tests (Vitest)
npm run test           # unit tests (Vitest)
npm run format         # prettier --write .
npm run format:check   # prettier --check .

# Production build and end-to-end verification
MOCK_API=true npm run build
npm run e2e            # 19 Playwright behavior tests
npm run e2e:layout     # 6 Playwright Figma measurement tests (38 assertions)
npm run e2e:visual     # visual regression against Figma baselines
```

## Decisions (D1 - D5)

Key architectural and styling decisions are recorded in [docs/decisions.md](docs/decisions.md):

- **D1 (Primary Blue):** `#086ED7` on authentication screens to match Figma measurements.
- **D2 (Palette):** Measured Figma palette scoped under `--auth-*` and Tailwind `colors.auth.*`.
- **D3 (Toggles):** Language and theme switchers removed from auth screens to match Figma.
- **D4 (Admin Forgot Password):** Reuses the doctor forgot password form inside an admin card layout.
- **D5 (Hero Pattern):** Shipped without the empty abstract pattern overlay.

## Design Tokens

- Core brief tokens live in `src/app/globals.css` and `tailwind.config.ts`.
- Auth-specific tokens are scoped under `--auth-*` variables (`--auth-primary: 8 110 215;`, `--auth-bg-login`, etc.) and accessible as `bg-auth-primary`, `border-auth-border-doctor`, etc.
- Fonts: Cairo Variable (default `font-sans`) and Inter Variable (`font-numeral` for OTP digits, masked numbers, and password dots).

## Routes

All routes are prefixed with `/{locale}` (`ar` default RTL, `en` LTR):

- `/doctor/login` - Doctor login
- `/doctor/forgot-password` - Doctor forgot password
- `/doctor/verify?method=phone|email` - OTP verification (UI only)
- `/admin/login` - Admin login
- `/admin/reset-password` - Mandatory first-login password reset
- `/admin/forgot-password` - Admin forgot password
- `/forbidden` - 403 error page

## Auth & Access Control

- Two-layer access control: coarse edge middleware checking session cookies, and fine-grained server layouts enforcing role and status checks.
- Roles and permissions defined in `src/config/permissions.ts`.
- Mock authentication API provided via Next.js route handlers (`src/app/api/auth/**`).
