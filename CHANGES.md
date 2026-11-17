# Raha 360 - Phase 0 & Phase 1 Changes

## Overview

This deliverable completes Phase 0 (foundation & repo hygiene) and Phase 1 (authentication visual conformance to Figma specifications) for the Raha 360 web application (Doctor and Admin portals).

All 38 pixel-level layout measurements across the 6 test scenarios now pass with **0 of 38 failures** (reduced from 26/38 failures in the initial baseline). All 4 test suites (`check`, `build`, `e2e`, `e2e:layout`) are 100% green.

---

## Phase 0: Foundation & Repo Hygiene (P0.1 - P0.6)

- **P0.1 Base Import:** Extracted Phase 0 and Phase 1 deliveries; verified base builds and typechecks.
- **P0.2 Hygiene:** Initialized git, `.gitignore`, `.nvmrc` (v22), `.editorconfig`, `engines` in `package.json`, `format:check` script, and Husky with `lint-staged` (Prettier and ESLint on commit, `npm run check` on pre-push).
- **P0.3 Test Tooling:** Configured Vitest, Playwright, and `@fontsource-variable/inter`. Verified 27 unit tests pass and reproduced red baseline (26/38 layout failures).
- **P0.4 Environment Validation:** Added `src/config/env.ts` with Zod validation for server and client environment variables (`NEXT_PUBLIC_API_URL`, `MOCK_API`, etc.).
- **P0.5 CI Pipeline:** Added `.github/workflows/ci.yml` covering lint, typecheck, unit tests, mock production build, and e2e layout tests.
- **P0.6 Decision Log:** Created `docs/decisions.md` recording ADRs D1 through D5 and updated `README.md`.

---

## Phase 1: Authentication Visual Conformance (S1 - S14)

- **S1 Decisions Confirmed:** D1 (primary blue `#086ED7`), D2 (palette scoped under `--auth-*`), D3 (toolbars removed from auth screens), D4 (admin forgot password reuses doctor form in a card), D5 (hero pattern layer omitted).
- **S2 Tokens & Inter Font:** Defined `--auth-*` CSS custom properties in `src/app/globals.css`, imported `@fontsource-variable/inter` in `src/app/[locale]/layout.tsx`, and configured Tailwind font families and auth colors.
- **S3 Figma Icons:** Implemented clean SVG icon components (`UserIcon`, `LockIcon`, `EyeOffIcon`, `EyeIcon`, `ArrowIcon`, `ArrowBackIcon`, `MailIcon`, `BriefcaseMedicalIcon`, `SmartphoneIcon`, `ShieldPersonIcon`, `InfoIcon`, `LockResetIcon`, `RequirementIcon`) in `src/components/icons/index.tsx`.
- **S4 Primitives & Layouts:** Built `TextField` (`src/components/ui/text-field.tsx`), `AuthButton` (`src/components/ui/auth-button.tsx`), and responsive layout components (`SplitHeroLayout`, `SplitIllustrationLayout`, `CenteredCardLayout` in `src/components/ui/auth-layouts-v2.tsx`).
- **S5 Doctor Login:** Matched Figma frame `405:1551` (40% form panel, 60% gradient hero `#086ED7` to `#054A8F` at 135.36°, 48px inputs with Inter password dots, 48px submit button with arrow icon, footer copyright and terms).
- **S6 Doctor Forgot Password:** Matched Figma frame `405:1513` (50%/50% split layout, white inputs, 48px button with `0 2px 6px` shadow, stethoscope illustration panel, and full Arabic spelling). Reused in admin forgot password.
- **S7 Doctor OTP:** Matched Figma frames `405:1612` (phone) and `405:1638` (email) (480px centred card, 64px icon circle with smartphone icon, 56x56 digit boxes, 30s countdown, LTR number presentation).
- **S8 Admin Login:** Matched Figma frame `439:51` (611px card on `#F2F3FC`, 4px `#0056AC` top bar, 48px logo circle with shield-person icon, 6px radius internal badge, 42px inputs with `#C1C6D5` border, inline-end forgot password link, 48px submit button with 12px arrow icon, info footer).
- **S9 Admin Password Reset:** Matched Figma frame `439:875` (448px card on `#F9F9FF`, 64px icon circle with lock-reset icon, 32px bold title, 44px inputs with Inter dots and eye toggle, `#F2F3FC` requirements box with `#0B6B4B` met indicators, 44px submit button with 13.33px icon).
- **S10 Message Corrections:** Corrected Arabic copy across `forgot.subtitle`, `verify.emailTitle`, `reset.subtitle`, and added `doctorLogin.copyright` and `doctorLogin.terms` in Arabic and English.
- **S11 Toolbar Removal:** Removed theme toggles and language switchers from all auth screens per decision D3; deleted obsolete `src/features/auth/components/auth-layouts.tsx`.
- **S12 Responsive & Derived States:** Applied mobile layouts (<768px form full width with wordmark, centred cards `100% - 32px`), `#DC2626` field error states, `#FEF2F2` status banners, and disabled countdown states with zero horizontal overflow across 375px, 768px, 1024px, and 1280px viewports.
- **S13 Visual Baselines:** Prepared visual regression test harness (`tests/visual/auth.visual.spec.ts`) configured to run against Figma baseline frames.
- **S14 Close-Out:** All checklists ticked across docs 01–05, git history formatted with atomic commits per step, and test suites verified green.

---

## Verification Results

| Suite                                     | Target                              | Result                                  | Status |
| ----------------------------------------- | ----------------------------------- | --------------------------------------- | ------ |
| `npm run check` (typecheck, lint, vitest) | 27 tests passing, 0 lint/tsc errors | 27/27 passed, 0 errors                  | GREEN  |
| `MOCK_API=true npm run build`             | Clean production build              | 26/26 pages generated                   | GREEN  |
| `npm run e2e:layout`                      | 0 of 38 failures                    | 0 of 38 failing (6/6 tests passed)      | GREEN  |
| `npm run e2e`                             | 19 tests passing                    | 19/19 passed                            | GREEN  |
| `npm run e2e:visual`                      | Clean execution                     | 6/6 skipped (safe before baseline PNGs) | GREEN  |
