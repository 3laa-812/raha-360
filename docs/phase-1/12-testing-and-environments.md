# 12 · Testing and environments

Everything in this document was run. The test code is in `reference-code/`.

## Environment variables

Copy `.env.example` to `.env.local`.

| Variable              | Used by                 | Default                                  | Purpose                                                                            |
| --------------------- | ----------------------- | ---------------------------------------- | ---------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_API_URL` | Browser                 | `/api`                                   | Base URL of the backend. `/api` is the built-in mock.                              |
| `API_INTERNAL_URL`    | Server (session lookup) | `http://localhost:4000/api`              | Where the server asks `GET /auth/{app}/me`. Only used when the mock is off.        |
| `MOCK_API`            | Server                  | on in development, **off in production** | Forces the mock on (`true`) or off (`false`). Read at **runtime**, not build time. |
| `E2E_PORT`            | Playwright              | `3100`                                   | Port for the test server                                                           |
| `PW_CHROMIUM_PATH`    | Playwright              | unset                                    | Path to a Chromium binary, for machines where Playwright cannot download browsers  |
| `CI`                  | Playwright              | unset                                    | Enables retries, the HTML report, and `forbidOnly`                                 |

`MOCK_API` matters because `next start` runs in production mode, where the mock is off. The Playwright config sets `MOCK_API=true` for its own server.

## Scripts

`package.json` additions on top of the phase 1 delivery:

```json
{
  "scripts": {
    "lint": "eslint .",
    "typecheck": "tsc --noEmit",
    "test": "vitest run",
    "test:watch": "vitest",
    "e2e": "playwright test tests/e2e",
    "e2e:layout": "playwright test tests/layout",
    "e2e:visual": "playwright test tests/visual",
    "check": "npm run typecheck && npm run lint && npm run test"
  },
  "dependencies": { "@fontsource-variable/inter": "^5.3.0" },
  "devDependencies": { "@playwright/test": "^1.65.1", "vitest": "^5.1.0" }
}
```

Add to `.gitignore`: `test-results`, `playwright-report`.

## Local setup

```bash
npm install
cp .env.example .env.local
npm run dev                                  # http://localhost:3000, redirects to /ar

# before the browser suites:
MOCK_API=true npm run build
npm run e2e                                  # behaviour
npm run e2e:layout                           # Figma measurements
npm run e2e:visual                           # pixel comparison, needs baselines
```

If Playwright cannot download its browser: `PW_CHROMIUM_PATH=/path/to/chrome npm run e2e`.

## The four test layers

| Layer      | Files                              | Count                    | Proves                                                                          | Runs against                 |
| ---------- | ---------------------------------- | ------------------------ | ------------------------------------------------------------------------------- | ---------------------------- |
| Unit       | `src/**/*.test.ts` (4 files)       | 27 tests                 | Pure logic: schemas, redirect guard, menus per role, formatters                 | Node                         |
| End to end | `tests/e2e/auth.spec.ts`           | 19 tests                 | Every flow in [09 · section 4](09-qa-and-gap-audit.md#4-flow-checks-functional) | Production build + mock API  |
| Layout     | `tests/layout/auth.layout.spec.ts` | 6 tests, 38 measurements | Sizes, fills and fonts equal the Figma numbers                                  | Production build             |
| Visual     | `tests/visual/auth.visual.spec.ts` | 6 tests                  | Pixel comparison with the Figma frame exports                                   | Production build + baselines |

Unit tests, e2e tests and the layout spec were all executed. Results at the time of writing:

| Suite  | On the shipped code                              | On the finished OTP worked example                |
| ------ | ------------------------------------------------ | ------------------------------------------------- |
| Unit   | 27 of 27 pass                                    | n/a                                               |
| E2E    | 19 of 19 pass                                    | OTP tests 4 of 4 pass                             |
| Layout | **26 of 38 measurements fail** (the target is 0) | OTP phone and email tests pass; total falls to 21 |
| Visual | 6 skipped (no baselines)                         | mechanism verified, see below                     |

### Unit tests

| File                                | Covers                                                                                         |
| ----------------------------------- | ---------------------------------------------------------------------------------------------- |
| `src/lib/auth/redirect.test.ts`     | `safeNext` accepts same-app paths and rejects `//`, `\`, `:`, other apps and absolute URLs     |
| `src/features/auth/schemas.test.ts` | Password rule checks, login and forgot schemas, reset schema (weak, mismatch, same-as-current) |
| `src/lib/auth/nav.test.ts`          | The admin menu for each role equals the RBAC frame; nothing shows when permissions are unknown |
| `src/utils/format.test.ts`          | Western digits, Gregorian dates, `AM/PM`, currency                                             |

### End-to-end tests

| Group             | Tests                                                                                                                                                                                           |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Doctor login      | redirect with `?next=`; validation, wrong password, password toggle, sign in and out; licence-number login; unsafe `?next=` ignored; doctor session cannot open admin; English is left-to-right |
| Forgot password   | invalid email blocked, success state                                                                                                                                                            |
| OTP               | 4 and 5 boxes; typing, backspace, incomplete code blocked; paste and disabled resend; complete code proceeds                                                                                    |
| Admin access      | menu per role (4 tests); wrong password; admin session cannot open doctor                                                                                                                       |
| First-login reset | forced, cannot be skipped, rules update, mismatch and wrong temporary password rejected, closes after success                                                                                   |
| Guard             | protected admin routes redirect signed-out visitors                                                                                                                                             |

### Layout measurements

Runs in Arabic at 1280px, the size of the Figma frames. It uses soft assertions, so one run lists **every** failing measurement.
The card is found from the page title (nearest bordered, rounded ancestor), so the test works before and after the markup changes.

| Screen          | Measurements                                                                                                                                 |
| --------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Doctor login    | form panel 512, hero 768, gradient 135.36° `#086ED7` to `#054A8F`, input heights 48, input fill `#F8F9FC`, button 48 and `#086ED7`, title 24 |
| Forgot password | panels 640 / 640, panel fill `#F2F4F6`, input 48 and white, button 48                                                                        |
| OTP phone       | page fill `#F7F8FA`, card 480, 4 boxes of 56 × 56, button 48                                                                                 |
| OTP email       | 5 boxes of 56 × 56, title `تأكيد البريد الالكتروني`                                                                                          |
| Admin login     | page fill `#F2F3FC`, card 611, input 42, button 48, title 24 / 600, card border `#C1C6D5`                                                    |
| Password reset  | page fill `#F9F9FF`, card 448, input 44, button 44, title 32, subtitle `لضمان أمن حسابك`                                                     |

**Red baseline on the shipped code** (what steps S4 to S10 must turn green):

| Screen              | Failing measurements (wanted → got)                                                                                                                                                  |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Doctor login (9)    | form panel 512 → 640; hero 768 → 640; gradient angle, start and end colours; email input 48 → 44; password input 48 → 44; input fill `#F8F9FC` → white; button `#086ED7` → `#0861D7` |
| Forgot password (2) | panel fill `#F2F4F6` → none; input 48 → 44                                                                                                                                           |
| OTP phone (3)       | page fill `#F7F8FA` → none; card 480 → 448; boxes 56 → 48                                                                                                                            |
| OTP email (2)       | boxes 56 → 48; title spelling                                                                                                                                                        |
| Admin login (6)     | page fill → none; card 611 → 448; input 42 → 44; title 24 → 20; weight 600 → 700; border `#C1C6D5` → `#E8E8E8`                                                                       |
| Password reset (4)  | page fill → none; button 44 → 48; title 32 → 20; subtitle `أمان` → should be `أمن`                                                                                                   |
| **Total**           | **26 of 38**                                                                                                                                                                         |

### Visual tests against Figma

1. Export each of the six frames from Figma at 1× (node IDs in the README) and save them as
   `tests/visual/baseline/<name>.png`. Names: `doctor-login`, `doctor-forgot-password`, `doctor-otp-phone`, `doctor-otp-email`, `admin-login`, `admin-reset-password`.
2. Each image must be exactly the frame size: 1280 × 1024, 1024, 1024, 1028, 1005, 877. The test sets the viewport to the same size.
3. `MOCK_API=true npm run build && npm run e2e:visual`.
4. Failures write `test-results/*-diff.png`. Fix the code.
5. Tolerance is `maxDiffPixelRatio: 0.02`. **Never** run `--update-snapshots` against Figma baselines to make a test pass.

A screen without a baseline is skipped, so the suite is safe to run early.
To snapshot your own build for regression (not a Figma comparison), run with `--update-snapshots`.

The mechanism was verified with self-made baselines: all six were captured at exactly the frame sizes, a clean re-run passed (the OTP countdown is frozen with `page.clock`), and a deliberately altered baseline failed with 6% of pixels different.

## Test contract: selectors the markup must keep

The suites rely on these. Keep them when restyling, or update the tests in the same commit.

| Selector                                                          | Where                                                                      |
| ----------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `input[autocomplete=username]`                                    | Doctor login identifier                                                    |
| `input[type=email]`                                               | Admin login, forgot password                                               |
| `input[autocomplete=current-password]`                            | Password fields on both logins; the "current" field on reset               |
| `input[autocomplete=new-password]`                                | New and confirm on reset                                                   |
| `button[type=submit]`                                             | The one submit button on each page                                         |
| `form [role=alert]`                                               | Field and API errors (scoped to the form, see gotchas)                     |
| `[role=group] input`                                              | OTP boxes                                                                  |
| `li.text-success`                                                 | Password rule met. If the class changes, update the reset test.            |
| `[data-testid=nav]`                                               | The placeholder admin page's menu list (removed when the real shell lands) |
| Button names `إظهار كلمة المرور`, `تسجيل الخروج`, `إعادة الإرسال` | Password toggle, logout, resend                                            |
| `main > section`, `main > aside`                                  | Panels of the two split layouts                                            |
| `h1`                                                              | The page title (used by the layout spec)                                   |

## CI

A reference GitHub Actions job. **It was not executed here**; check it in a real pipeline.

```yaml
name: ci
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: npm }
      - run: npm ci
      - run: npm run check
      - run: npx playwright install --with-deps chromium
      - run: MOCK_API=true npm run build
      - run: npm run e2e
      - run: npm run e2e:layout
      - run: npm run e2e:visual
      - uses: actions/upload-artifact@v4
        if: failure()
        with:
          name: playwright-report
          path: |
            playwright-report
            test-results
```

## Gotchas found while building and testing

| #   | Gotcha                                                                                                                                  | What to do                                                           |
| --- | --------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| 1   | Next.js renders an empty `role="alert"` route announcer, so `locator('[role=alert]')` counts one extra                                  | Scope to `form [role=alert]`                                         |
| 2   | `Intl` currency output uses a non-breaking space (U+00A0) between code and amount                                                       | Normalise whitespace in tests                                        |
| 3   | `playwright test --update-snapshots` with no value means mode `changed`, not `all`                                                      | Compare against `['all', 'changed']`                                 |
| 4   | `next start` is production mode, so the mock is off                                                                                     | Set `MOCK_API=true`; the Playwright config does                      |
| 5   | Build summary labels `/doctor` and `/admin` as `●` (static) although they are per request                                               | Trust the e2e tests; the layouts export `dynamic = 'force-dynamic'`  |
| 6   | `useSearchParams()` in a client component forces a Suspense boundary                                                                    | Read `searchParams` in the server page and pass props down           |
| 7   | In Next 15, `params` and `searchParams` are Promises                                                                                    | `await` them                                                         |
| 8   | The next-intl `redirect` needs `locale`                                                                                                 | `redirect({ href, locale })`                                         |
| 9   | React 19 passes `ref` as a normal prop                                                                                                  | No `forwardRef` needed, which is why `TextField` is a plain function |
| 10  | `eslint .` also lints generated files                                                                                                   | `next-env.d.ts` is in the ignore list                                |
| 11  | Playwright's `toBeDisabled()` honours `aria-disabled` on buttons                                                                        | The OTP resend link uses `aria-disabled`                             |
| 12  | Spaces inside Tailwind arbitrary values must be written as underscores (`grid-cols-[40fr_60fr]`, `shadow-[0_1px_1px_rgba(0,0,0,0.05)]`) | Used throughout the reference code                                   |
| 13  | Cairo's Arabic subset loads from Fontsource; first paint can use a fallback                                                             | Wait for `document.fonts.ready` before screenshots                   |
| 14  | The masked phone number is scrambled in the Figma render                                                                                | Isolate it with `<bdi dir="ltr">`; see [03](03-doctor-otp.md)        |

### Sandbox notes (only if you work in a restricted shell)

- Brace expansion (`mkdir a/{b,c}`) may not work in `sh`; it creates a folder literally named `{b,c}`. Use `bash` or list the paths.
- `pkill -f "next start"` can kill the shell that contains that text. Start servers inside the same command that uses them, or kill by port.
- Background servers may not survive between commands.

## Troubleshooting

| Symptom                                          | Likely cause                                                       | Fix                                                           |
| ------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------- |
| Every page returns 404 under `/api/auth`         | Mock is off                                                        | `MOCK_API=true`                                               |
| Login works, then the next page bounces to login | The server cannot read the session (mock off, backend unreachable) | Check `MOCK_API` and `API_INTERNAL_URL`                       |
| e2e tests fail to start the server               | Port in use, or no production build                                | `npm run build`; change `E2E_PORT`                            |
| `browserType.launch: Executable doesn't exist`   | Browser not installed                                              | `npx playwright install chromium` or set `PW_CHROMIUM_PATH`   |
| Visual test reports a size mismatch              | Baseline is not the exact frame size                               | Re-export at 1×, check the table above                        |
| Visual diffs only in text edges                  | Font rendering differs                                             | Confirm fonts loaded; stay within 2%                          |
| Layout spec cannot find the card width           | Page has no `h1`, or the card has no border                        | Keep an `h1`; the card needs a border and radius of 8 or more |

## Reference code index

`reference-code/` mirrors project paths. Copy files to the same place.

| File                                                                         | Purpose                                                                            |
| ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `vitest.config.ts`, `src/**/*.test.ts`                                       | Unit tests                                                                         |
| `playwright.config.ts`                                                       | Server, ports, snapshot path, optional browser path                                |
| `tests/e2e/auth.spec.ts`                                                     | Flow tests                                                                         |
| `tests/layout/auth.layout.spec.ts`                                           | Figma measurements (red until the design is matched)                               |
| `tests/visual/auth.visual.spec.ts`                                           | Pixel comparison                                                                   |
| `tokens-and-fonts.patch`                                                     | Token variables, Tailwind colours, Inter. Dry-run tested against the shipped code. |
| `src/components/ui/text-field.tsx`, `auth-button.tsx`, `auth-layouts-v2.tsx` | Primitives; 38 of 38 size measurements matched                                     |
| `worked-example-otp/`                                                        | One finished screen, tested and compared with Figma                                |
