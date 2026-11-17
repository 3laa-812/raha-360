# 11 · Implementation plan

Goal: bring the existing phase 1 code to a pixel match with the Figma frames and close the phase.
Behaviour (routing, validation, sessions, RBAC) already works and is covered by tests.
The remaining work is **visual conformance, tests and assets**.

### File inventory and what happens to each

| Status  | Meaning                            |
| ------- | ---------------------------------- |
| KEEP    | No change                          |
| EXTEND  | Add to it                          |
| RESTYLE | Same logic, new markup and classes |
| REWRITE | Replace content                    |
| NEW     | Does not exist yet                 |

| File                                                                                    | Status             | Work                                                                  |
| --------------------------------------------------------------------------------------- | ------------------ | --------------------------------------------------------------------- |
| `src/app/globals.css`                                                                   | EXTEND             | Add the `--auth-*` variables (patch)                                  |
| `tailwind.config.ts`                                                                    | EXTEND             | Add `colors.auth.*` and `fontFamily.numeral` (patch)                  |
| `src/app/[locale]/layout.tsx`                                                           | EXTEND             | Import Inter (patch)                                                  |
| `src/components/ui/text-field.tsx`                                                      | NEW                | From `reference-code`                                                 |
| `src/components/ui/auth-button.tsx`                                                     | NEW                | From `reference-code`                                                 |
| `src/features/auth/components/auth-layouts.tsx`                                         | DELETE (end of S9) | Replaced by `src/components/ui/auth-layouts-v2.tsx` (see S4)          |
| `src/components/ui/auth-layouts-v2.tsx`                                                 | NEW                | From `reference-code`                                                 |
| `src/components/shared/form-field.tsx`                                                  | EXTEND             | Add `labelClassName`                                                  |
| `src/components/shared/password-input.tsx`                                              | REWRITE            | Built on `TextField` with a trailing toggle                           |
| `src/components/shared/otp-input.tsx`                                                   | RESTYLE            | 56px boxes, colours, digit style                                      |
| `src/components/shared/submit-button.tsx`                                               | KEEP               | Still used outside auth; auth uses `AuthButton`                       |
| `src/components/ui/input.tsx`, `button.tsx`                                             | KEEP               | Product-wide primitives                                               |
| `src/components/shared/language-switcher.tsx`, `theme-toggle.tsx`                       | KEEP               | Removed from auth layouts (D3)                                        |
| `src/components/icons/*`                                                                | NEW                | Figma SVGs as components (S3)                                         |
| `src/features/auth/components/doctor-login-form.tsx`                                    | RESTYLE            | S5                                                                    |
| `src/features/auth/components/forgot-password-form.tsx`                                 | RESTYLE            | S6                                                                    |
| `src/features/auth/components/verify-otp-form.tsx`                                      | RESTYLE            | S7                                                                    |
| `src/features/auth/components/admin-login-form.tsx`                                     | RESTYLE            | S8                                                                    |
| `src/features/auth/components/reset-password-form.tsx`                                  | RESTYLE            | S9                                                                    |
| `src/features/auth/components/password-rules.tsx`                                       | RESTYLE            | S9                                                                    |
| `src/features/auth/components/form-error.tsx`                                           | RESTYLE            | Banner style from [06](06-shared-components.md#status-banner-derived) |
| `src/app/[locale]/(doctor-public)/doctor/{login,forgot-password,verify}/page.tsx`       | RESTYLE            | New layouts and panel content                                         |
| `src/app/[locale]/(admin-public)/admin/{login,reset-password,forgot-password}/page.tsx` | RESTYLE            | New card layouts                                                      |
| `messages/{ar,en}/auth.json`                                                            | EXTEND             | String fixes and new keys (section 5)                                 |
| `vitest.config.ts`, `playwright.config.ts`, `tests/**`, `src/**/*.test.ts`              | NEW                | From `reference-code`                                                 |
| Everything else (session, middleware, mock API, config, i18n, hooks, services, schemas) | KEEP               | Behaviour is correct and tested                                       |

## 2. Decisions before starting

Defaults are applied in [10](10-technical-decisions.md#defaults-applied-to-the-open-decisions).
Ask for D1 to D3 before S2; D4 and D5 do not block.

## 3. Steps

Each step ends in a commit. Run `npm run check` before every commit.
Estimates assume one developer who has read docs 00 to 09.

### S0 · Add the test tooling (0.5 h)

1. Copy from `reference-code/`: `vitest.config.ts`, `playwright.config.ts`, `tests/`, and the four `*.test.ts` files to the same paths.
2. `npm i -D vitest @playwright/test` then `npm i @fontsource-variable/inter`.
3. Add scripts to `package.json` (see [12](12-testing-and-environments.md#scripts)).
4. Add to `.gitignore`: `test-results`, `playwright-report`.
5. `npm run check` → typecheck, lint and 27 unit tests pass.
6. `MOCK_API=true npm run build && npm run e2e` → 19 e2e tests pass.
7. `npm run e2e:layout` → **26 of 38 measurements fail**. This is the red baseline (listed in [12](12-testing-and-environments.md#layout-measurements)); steps S4 to S10 turn it green.

**Exit:** the behaviour of the shipped code is locked by tests before any styling change, and the distance to the design is measured.

### S1 · Confirm decisions (0.25 h)

Record D1 to D5 answers in the README. If D1 or D2 change, adjust S2 only.

### S2 · Tokens and fonts (0.5 h)

```bash
patch -p1 < docs/phase-1/reference-code/tokens-and-fonts.patch
```

The patch (dry-run tested against the shipped code) adds the `--auth-*` variables, the Tailwind `auth` colour group,
`font-numeral`, and the Inter import. It also adds `--auth-primary-hover: 7 101 198` (derived, `#0765C6`).

**Exit:** `npm run build` passes; `bg-auth-primary` resolves to `rgb(8, 110, 215)`.

### S3 · Icons from Figma (2 h)

1. For each node in [08 · Icons](08-localization-rtl.md#icons), export the SVG with the Figma connector's `download_assets` tool (asset URLs expire after about 7 days, so download immediately).
2. Create one component per glyph in `src/components/icons/`, for example `UserIcon`, `LockIcon`, `EyeOffIcon`, `MailIcon`, `ArrowIcon`, `BriefcaseMedicalIcon`, `SmartphoneIcon`, `ShieldPersonIcon`, `InfoIcon`, `LockResetIcon`, `RequirementIcon`.
3. Rules for each component: keep the original `viewBox`, accept `className`, set `aria-hidden="true"`, and for single-colour glyphs replace the fixed fill with `currentColor` so the parent controls the colour. Size comes from the spec tables (for example 13.33 × 13.33), not from a hard-coded attribute.
4. Add `src/components/icons/index.ts` re-exporting all of them.

**Exit:** every icon in 08 exists and renders at its specified size.
Until a glyph is exported, a `lucide-react` placeholder is acceptable but must be listed in the PR.

### S4 · Primitives and layouts (2 h)

1. Add `text-field.tsx` and `auth-button.tsx` unchanged (they compile and were measured).
2. Add `reference-code/src/components/ui/auth-layouts-v2.tsx` at the same path (`src/components/ui/auth-layouts-v2.tsx`); the worked example imports it from there. It exports `SplitHeroLayout`, `SplitIllustrationLayout` and `CenteredCardLayout`. Migrate each screen to it in S5 to S9, then delete the old `src/features/auth/components/auth-layouts.tsx` (`Toolbar`, `AuthSplitLayout`, `AuthCardLayout`, `AuthBadgeIcon`) once no page imports it. Renaming `-v2` away at that point is optional.
3. `FormField`: add an optional `labelClassName` prop (default keeps the current style) so each screen sets its own label style.
4. `PasswordInput`: rebuild on `TextField` with `trailing` = the eye toggle button (hit area at least 40 × 40, `aria-label`, `aria-pressed`) and an optional `leading` lock icon. Accept a `variant`.
5. Wrap each auth page's content so it ignores the dark theme: the layouts already set explicit backgrounds and use `--auth-*` colours, so set the text colour explicitly (`text-auth-heading-doctor` or `text-auth-heading-admin`) on the root element.

**Measured result of the reference code at 1280px:** form panel 512, hero 768 (form on the right in Arabic, left in English),
inputs 48 / 48 / 42 / 44, buttons 48 / 48 / 48 / 48 / 44, card widths 480 / 611 / 448, leading icon 12px from the start edge. 38 of 38 measurements matched.

**Exit:** the reference measurements still hold after integration, and `npm run e2e:layout` shows fewer failures than the baseline.

### S5 · Doctor login (2 h)

Spec: [01](01-doctor-login.md). Gaps closed: G1 to G8, L1 to L10.

| File                    | Change                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `doctor/login/page.tsx` | Render `<SplitHeroLayout hero={…}>`. Hero: wordmark row (`Raha 360` Cairo Bold 24/32, −0.6px, with the 30px briefcase icon on the inline-start side), heading `text-[28px] leading-[35px] font-bold`, paragraph `text-lg leading-7 text-white/80 max-w-[448px]`, heading has `pt-8`. Stack gap 16.                                                                                                                                                                                  |
| `doctor-login-form.tsx` | Container `space-y-8`. Title `text-2xl font-bold text-auth-heading-doctor` (24/32). Subtitle `text-base text-auth-secondary`. Form `space-y-6`. Labels `text-base font-medium text-auth-label`. Email: `TextField variant="doctorFilled"` with `leading={<UserIcon/>}`. Password: `variant="doctorFilled"` with `leading={<LockIcon/>}` and the eye trailing. Forgot link `text-base text-auth-primary` on the label row. Button: `AuthButton variant="login" icon={<ArrowIcon/>}`. |
| Footer (new)            | `border-t border-auth-border-doctor pt-[25px]`, line 1 `text-base text-auth-secondary` with a `font-medium text-auth-primary` link, line 2 `text-xs font-medium text-auth-footer`: copyright then a terms link.                                                                                                                                                                                                                                                                     |

**Exit:** checklist in [01](01-doctor-login.md#acceptance-checklist) passes.

### S6 · Doctor forgot password (2 h)

Spec: [02](02-doctor-forgot-password.md). Gaps closed: F1 to F6.

| File                       | Change                                                                                                                                                                                                                                                                                                                                                                                 |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `forgot-password/page.tsx` | Render `<SplitIllustrationLayout panel={…}>` (doctor). Panel: the background image (from node `405:1540`) at `mix-blend-multiply opacity-80` filling the panel, then a centred column with the 80px white circle (shadow `0 2px 6px rgba(0,0,0,0.06)`, briefcase icon 33.33 in `text-auth-primary`), `h2` 24/32 bold, text `text-sm leading-[22px] text-auth-secondary max-w-[300px]`. |
| `forgot-password-form.tsx` | Back link `text-[13px] leading-5 text-auth-secondary` with a 16px arrow. Title 24/32 bold, subtitle `text-sm leading-[22px] text-auth-secondary`. Label `text-[13px] leading-5 font-normal text-auth-label`. `TextField variant="doctorOutline"` with the 20 × 16 mail icon. `AuthButton variant="forgot"` with no icon. Keep the derived success state.                               |

For the **admin** forgot-password page use `CenteredCardLayout kind="adminLogin"` with the same form (D4).

**Exit:** checklist in [02](02-doctor-forgot-password.md#acceptance-checklist) passes.

### S7 · OTP (1.5 h)

Spec: [03](03-doctor-otp.md). Gaps closed: O1 to O8.

| File                  | Change                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `verify/page.tsx`     | `CenteredCardLayout kind="otp"`; remove the toolbar                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `verify-otp-form.tsx` | Card inner padding: header `px-6 pb-4 pt-6`, content `px-6 pb-6`, gap 32. Icon circle 64px `bg-auth-primary/10` with the smartphone icon (both variants). Title 24/32 bold `text-auth-heading-doctor`, subtitle 14/22 `text-auth-secondary`. Phone value `font-numeral text-sm font-medium text-auth-heading-doctor tracking-[-0.14px]`; email value `text-sm font-medium text-[#818181]`. Resend row 13/20; timer `font-numeral text-sm font-medium text-auth-placeholder-light`. `AuthButton variant="otp"`. |
| `otp-input.tsx`       | Boxes `size-14` (56px), gap 8, `rounded-lg`, `border-auth-border-doctor`, white fill, digit `text-2xl font-semibold` (derived). Keep behaviour.                                                                                                                                                                                                                                                                                                                                                                |

A finished, tested version of this step is in `reference-code/worked-example-otp/` (three source files plus `messages.patch` for the email-title spelling); start from it. It keeps the resend link blue and inactive during the countdown (Figma default) and renders the phone number left-to-right.

**Exit:** checklist in [03](03-doctor-otp.md#acceptance-checklist) passes; `npm run e2e:layout -- -g OTP` and the OTP e2e tests pass.

### S8 · Admin login (1.5 h)

Spec: [04](04-admin-login.md). Gaps closed: A1 to A10.

| File                   | Change                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `admin/login/page.tsx` | `CenteredCardLayout kind="adminLogin"` with `className="relative"`. Top bar: absolutely positioned 4px `bg-auth-accent`. Card content padding `px-[25px] pb-[25px] pt-[33px]`, gap 32. Logo: 48px circle `bg-auth-logo-bg` with the shield-person icon, `mb-4`. Title `text-2xl font-semibold leading-[31.2px] text-auth-heading-admin`. Badge: `rounded-md bg-auth-badge-bg/30 px-3 py-1 text-[13px] leading-[18px] font-semibold text-auth-badge-text`. |
| `admin-login-form.tsx` | Form `space-y-5`. Labels `text-[13px] leading-[18px] font-bold text-auth-heading-admin`, label-to-input gap 6. `TextField variant="admin"` with mail icon; password with lock and eye. Forgot link **moved to the inline-end**: `text-end text-[13px] leading-[18px] font-semibold text-auth-accent`, `pt-1`. `AuthButton variant="admin" icon={<ArrowIcon className="size-3"/>}` inside `pt-2`.                                                          |
| Footer                 | `border-t border-auth-border-admin pt-[17px]`, centred row gap 6: text `text-xs font-bold leading-4 tracking-[0.6px] text-auth-footer` plus the 11.67px info icon.                                                                                                                                                                                                                                                                                        |

**Exit:** checklist in [04](04-admin-login.md#acceptance-checklist) passes.

### S9 · Admin password reset (1.5 h)

Spec: [05](05-admin-password-reset.md). Gaps closed: R1 to R7.

| File                      | Change                                                                                                                                                                                                                                                                                                                        |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `reset-password/page.tsx` | `CenteredCardLayout kind="reset"`, card padding 32 (plus the 1px border), gap 24. Header gap 7.5: 64px circle `bg-auth-primary/10` with the lock-reset icon (26.67), `mb-2`. Title `text-[32px] leading-[38.4px] font-bold tracking-[-0.64px] text-auth-heading-admin`. Subtitle `text-sm leading-5 text-auth-label` centred. |
| `reset-password-form.tsx` | Form `space-y-4`. Labels 13/18 bold. `PasswordInput variant="reset"` (44px, Inter dots, eye at the end, **no lock**). Requirements wrapper `pt-2`. `AuthButton variant="reset" icon={…}` inside `pt-4`.                                                                                                                       |
| `password-rules.tsx`      | Box `rounded-lg border border-auth-border-admin/50 bg-auth-bg-admin p-[17px]`, gap 8; title 13/18 bold; list gap 4; item row gap 8, icon 13.33 on the inline-start side, text 13/18 `text-auth-label`. Met state (derived): filled check, text and icon `text-[#0B6B4B]`.                                                     |

**Exit:** checklist in [05](05-admin-password-reset.md#acceptance-checklist) passes; the e2e test that counts `li.text-success` is updated to the new class if you change it.

### S10 · Messages (0.5 h)

Apply section 5. Run `npm run check`.

### S11 · Remove the toolbar from auth screens (0.5 h)

Confirm no auth page renders `LanguageSwitcher` or `ThemeToggle` (D3). Locale remains switchable by URL. If D3 is reversed, add the controls inside `SplitHeroLayout`'s form panel, not over the hero.

### S12 · Responsive and derived states (1.5 h)

Apply the rules in [09 · section 3](09-qa-and-gap-audit.md#3-responsive-and-derived-rules) and the derived states in docs 01 to 05:
focus ring colours, error colour `#DC2626`, the error banner, the pending spinner, the disabled resend button.
Verify at 375, 768, 1024 and 1280 widths in both languages; no horizontal scroll at any width.

### S13 · Visual baselines against Figma (3 h)

1. For each of the six frames, export a PNG at 1× from Figma (`get_screenshot`, or Export in the UI). Node IDs and sizes are in the README table.
2. Save as `tests/visual/baseline/<name>.png` using the names in `tests/visual/auth.visual.spec.ts`. Each image must be exactly the frame size.
3. `MOCK_API=true npm run build && npm run e2e:visual`.
4. Open `test-results/*-diff.png` for failures. Fix the code; **never** run `--update-snapshots` to make a Figma comparison pass.
5. Allowed tolerance is `maxDiffPixelRatio: 0.02`. Expect small differences where the design uses a stock image or blur.

**Exit:** all six visual tests pass, or each remaining difference is explained in the PR. `npm run e2e:layout` shows 0 of 38 failing.

### S14 · Close-out (1 h)

- `npm run check`, `MOCK_API=true npm run build`, `npm run e2e`, `npm run e2e:visual` all green.
- Walk the [09 · flow checks](09-qa-and-gap-audit.md#4-flow-checks-functional) once by hand in Arabic and English.
- Tick every checklist in docs 01 to 05.
- Update `CHANGES-phase1.md`; open a PR.

**Total estimate: about 20 hours.**

## 4. Gap IDs to steps

| Gap IDs    | Step |
| ---------- | ---- |
| G1, G6     | S2   |
| G2, G3, G4 | S4   |
| G5         | S11  |
| G7, G8     | S3   |
| L1 to L10  | S5   |
| F1 to F6   | S6   |
| O1 to O8   | S7   |
| A1 to A10  | S8   |
| R1 to R7   | S9   |

## 5. Message changes

`messages/ar/auth.json`

| Key                     | Current                                 | Change to                                          |
| ----------------------- | --------------------------------------- | -------------------------------------------------- |
| `forgot.subtitle`       | أدخل بريدك وسنرسل لك رابط إعادة التعيين | أدخل بريدك الإلكتروني وسنرسل لك رابط إعادة التعيين |
| `verify.emailTitle`     | تأكيد البريد الإلكتروني                 | تأكيد البريد الالكتروني                            |
| `reset.subtitle`        | …لضمان أمان حسابك                       | …لضمان أمن حسابك                                   |
| `doctorLogin.copyright` | (missing)                               | © 2024 راحة 360. جميع الحقوق محفوظة.               |
| `doctorLogin.terms`     | (missing)                               | الشروط والأحكام                                    |

`messages/en/auth.json`: add `doctorLogin.copyright` = `© 2024 Raha 360. All rights reserved.` and `doctorLogin.terms` = `Terms and conditions`.
The wordmark `Raha 360` is rendered as a literal on both locales, so it is not in the messages.
`common.brand` keeps its current values for page titles.

## 6. Risks

| Risk                                                                 | Impact                              | Mitigation                                                                                            |
| -------------------------------------------------------------------- | ----------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Figma tool-call limit reached (it happened once on the Starter plan) | Blocks asset export and screenshots | Export frames and SVGs in one session; the uploaded PNG zips are a fallback for visual reference only |
| Figma asset URLs expire (about 7 days)                               | Missing icons later                 | Download in S3, commit the components                                                                 |
| Stock hero image has baked-in text ("Forgot password")               | Visual test noise                   | Ask design for a clean export; keep the diff tolerance                                                |
| Visual diffs from font rendering                                     | False failures                      | Compare at the same viewport; allow 2%; investigate above that                                        |
| Two primary blues coexist (ADR-04)                                   | Inconsistent product later          | Resolve when the dashboard frames are read                                                            |
| Backend contract changes                                             | Rework of services and mock         | Contract is isolated in `auth.service.ts` and the mock routes                                         |
| Arrow direction in RTL not confirmed                                 | Minor visual mismatch               | Keep as drawn; confirm with design                                                                    |

## 7. Branch and PR plan

One branch, `phase-1/design-match`, one commit per step (`S2: auth tokens and Inter`, and so on).
PR description: link to this plan, the checklists ticked, visual test output, and the list of placeholders still in use.

## 8. Out of scope

OTP backend, social login, "remember me", dark mode for auth, the dashboards, the doctor application flow, CSP and rate limiting.
