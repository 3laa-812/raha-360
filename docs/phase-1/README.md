# Raha 360 · Phase 1: Authentication

Design-matched specification, technical decisions and implementation plan for the six authentication
frames in the Figma file **raha**. Every size, colour, font and string was read directly from Figma
(`get_design_context` and node metadata), not estimated from screenshots.

|             |                                                                                                             |
| ----------- | ----------------------------------------------------------------------------------------------------------- |
| Figma file  | `c2kLfOHajy7J7jwxLha5Vf` ("raha")                                                                           |
| Doctor page | [node 404:1512](https://www.figma.com/design/c2kLfOHajy7J7jwxLha5Vf/raha?node-id=404-1512)                  |
| Admin page  | [node 408:2](https://www.figma.com/design/c2kLfOHajy7J7jwxLha5Vf/raha?node-id=408-2)                        |
| Read on     | 2026-11-15                                                                                                  |
| Stack       | Next.js 15 (App Router), React 19, TypeScript, Tailwind 3, next-intl, React Hook Form + Zod, TanStack Query |
| Languages   | Arabic (default, RTL) and English                                                                           |

## Start here

| If you are                      | Read                                                                                                    |
| ------------------------------- | ------------------------------------------------------------------------------------------------------- |
| An agent about to implement     | [13 · Agent playbook](13-agent-playbook.md), then [11 · Implementation plan](11-implementation-plan.md) |
| A developer reviewing decisions | [10 · Technical decisions](10-technical-decisions.md)                                                   |
| Checking a screen against Figma | The screen spec (01 to 05) and [09 · QA](09-qa-and-gap-audit.md)                                        |
| Setting up tests or CI          | [12 · Testing and environments](12-testing-and-environments.md)                                         |

## Documents

| Document                                                         | Contents                                                                                         |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| [00-design-tokens.md](00-design-tokens.md)                       | Measured colours, type scale, spacing, radii, shadows; how they relate to the brief's six tokens |
| [01-doctor-login.md](01-doctor-login.md)                         | Frame `405:1551`                                                                                 |
| [02-doctor-forgot-password.md](02-doctor-forgot-password.md)     | Frame `405:1513`                                                                                 |
| [03-doctor-otp.md](03-doctor-otp.md)                             | Frames `405:1612` (phone) and `405:1638` (email)                                                 |
| [04-admin-login.md](04-admin-login.md)                           | Frame `439:51`                                                                                   |
| [05-admin-password-reset.md](05-admin-password-reset.md)         | Frame `439:875`                                                                                  |
| [06-shared-components.md](06-shared-components.md)               | Input, password field, button, OTP boxes, layouts: exact variants                                |
| [07-behavior-and-flows.md](07-behavior-and-flows.md)             | Flows, guards, validation, API contract, mock accounts                                           |
| [08-localization-rtl.md](08-localization-rtl.md)                 | Arabic strings from Figma, proposed English, RTL rules, icon node list                           |
| [09-qa-and-gap-audit.md](09-qa-and-gap-audit.md)                 | Acceptance checklist, and the 50 differences between the shipped code and the design             |
| [10-technical-decisions.md](10-technical-decisions.md)           | Architecture decisions with reasons, versions, security, defaults for open decisions             |
| [11-implementation-plan.md](11-implementation-plan.md)           | File inventory, steps S0 to S14 with exact files and exit criteria, risks                        |
| [12-testing-and-environments.md](12-testing-and-environments.md) | Environment variables, scripts, four test layers, Figma baselines, CI, gotchas                   |
| [13-agent-playbook.md](13-agent-playbook.md)                     | Working agreement, how to read Figma, conventions, definition of done                            |
| [reference-code/](reference-code/)                               | Tested code: tests, configs, primitives, a token patch, one finished screen                      |

## Scope

Six frames, five distinct screens:

| #   | Screen                         | Frame (node) | Size      | Spec                               |
| --- | ------------------------------ | ------------ | --------- | ---------------------------------- |
| 1   | Doctor login                   | `405:1551`   | 1280×1024 | [01](01-doctor-login.md)           |
| 2   | Doctor forgot password         | `405:1513`   | 1280×1024 | [02](02-doctor-forgot-password.md) |
| 3a  | OTP, phone                     | `405:1612`   | 1280×1024 | [03](03-doctor-otp.md)             |
| 3b  | OTP, email                     | `405:1638`   | 1280×1028 | [03](03-doctor-otp.md)             |
| 4   | Admin login                    | `439:51`     | 1280×1005 | [04](04-admin-login.md)            |
| 5   | Admin mandatory password reset | `439:875`    | 1280×877  | [05](05-admin-password-reset.md)   |

## Current state

| Area                                                      | Status                                                                                                                                             |
| --------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Behaviour (routing, validation, sessions, RBAC, mock API) | Built and tested                                                                                                                                   |
| Visual match to Figma                                     | **Not yet.** 26 of 38 layout measurements fail on the code shipped earlier. Closing this is the work in [11](11-implementation-plan.md).           |
| Tests                                                     | Written and run (27 unit, 19 end-to-end, 6 layout, 6 visual harness). Not yet in the earlier zips; they are in [reference-code/](reference-code/). |
| OTP                                                       | UI only, by decision                                                                                                                               |

### What was verified, and how

| Claim                                 | Evidence                                                                                                                                                                                                        |
| ------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Behaviour is correct                  | 19 Playwright tests and 27 unit tests pass on the shipped code                                                                                                                                                  |
| The design gap is real and measurable | Layout spec: 26 of 38 measurements fail on the shipped code (listed in [12](12-testing-and-environments.md#layout-measurements))                                                                                |
| The reference primitives match Figma  | 38 of 38 measured sizes, fills, shadows and fonts matched at 1280px, in Arabic and mirrored English                                                                                                             |
| The token patch is safe               | Dry-run applied cleanly to the shipped code; result compiles, lints and builds                                                                                                                                  |
| The OTP worked example is correct     | Passes the OTP layout tests and OTP behaviour tests; compared visually with the Figma export                                                                                                                    |
| The visual harness works              | Skips without baselines; captures exact frame sizes; passes on a clean re-run; fails when an image is altered                                                                                                   |
| The documented steps work as written  | Clean-room run: unzip both earlier deliveries, apply S0, S2, S4 and S7 from these docs. Typecheck, lint, 27 unit and 19 e2e tests pass; layout failures fall from 26 to 21 and both OTP layout tests turn green |
| Not verified                          | The CI workflow (never executed), the Figma baselines (not exported yet), responsive layouts (not designed)                                                                                                     |

## Read this first: three things that affect every screen

1. **The brief's tokens and the Figma values differ.** The Figma file defines no variables, so every frame
   uses hard-coded hex values close to, but not the same as, the six brand tokens. The frames use primary `#086ED7`,
   the brief says `#0861D7`. See [00](00-design-tokens.md#brief-tokens-vs-figma).
2. **Figma only draws the default state.** There are no focus, error, loading or disabled states, no success state for
   forgot password, and no responsive layouts. These are **derived** and marked as such.
3. **The design is Arabic only.** English strings are proposals; the English layout is the mirror image.

## Precedence rule

1. Figma measured value (documented here)
2. Brief token, where Figma is silent
3. Derived rule, marked **(derived)**

## Routes

All routes are prefixed with `/{locale}` (`ar` default, `en`).

| Route                                | Screen                                    | Access                                 |
| ------------------------------------ | ----------------------------------------- | -------------------------------------- |
| `/doctor/login`                      | Doctor login                              | public                                 |
| `/doctor/forgot-password`            | Doctor forgot password                    | public                                 |
| `/doctor/verify?method=phone\|email` | OTP (UI only)                             | public                                 |
| `/admin/login`                       | Admin login                               | public                                 |
| `/admin/reset-password`              | Mandatory first-login reset               | admin session with `mustResetPassword` |
| `/admin/forgot-password`             | Not in Figma; the admin login links to it | public                                 |
| `/forbidden`                         | Not in Figma; 403                         | any                                    |

## Decisions

The plan proceeds with the defaults below, each reversible. Answer them to change course.
Full reasoning: [10](10-technical-decisions.md#defaults-applied-to-the-open-decisions).

| #   | Decision                                                             | Default applied                           | Status |
| --- | -------------------------------------------------------------------- | ----------------------------------------- | ------ |
| D1  | Primary blue: brief `#0861D7` or Figma `#086ED7`                     | `#086ED7` on the six auth screens         | Open   |
| D2  | The brief's six tokens are a subset; the frames use about 27 colours | Measured palette, scoped under `--auth-*` | Open   |
| D3  | Language and theme toggles are not drawn on any auth frame           | Removed from the auth screens             | Open   |
| D4  | The admin login links to a forgot-password page that is not designed | Reuse the doctor form in a card           | Open   |
| D5  | The doctor login hero has an empty "abstract medical pattern" layer  | Ship without it                           | Open   |

## Plan at a glance

| Step | Work                                              | Estimate       |
| ---- | ------------------------------------------------- | -------------- |
| S0   | Add test tooling; lock behaviour; measure the gap | 0.5 h          |
| S1   | Confirm decisions                                 | 0.25 h         |
| S2   | Tokens and Inter font (apply the patch)           | 0.5 h          |
| S3   | Export Figma icons as components                  | 2 h            |
| S4   | Primitives and layouts                            | 2 h            |
| S5   | Doctor login                                      | 2 h            |
| S6   | Doctor forgot password                            | 2 h            |
| S7   | OTP (worked example provided)                     | 1.5 h          |
| S8   | Admin login                                       | 1.5 h          |
| S9   | Admin password reset                              | 1.5 h          |
| S10  | Message fixes                                     | 0.5 h          |
| S11  | Remove the toolbar from auth screens              | 0.5 h          |
| S12  | Responsive and derived states                     | 1.5 h          |
| S13  | Visual baselines against Figma                    | 3 h            |
| S14  | Close-out                                         | 1 h            |
|      | **Total**                                         | **about 20 h** |

Details, files and exit criteria for each step are in [11](11-implementation-plan.md).

## Definition of done

See [13 · Agent playbook](13-agent-playbook.md#definition-of-done-for-the-phase). In short: all steps done, all four test suites green
(layout spec at 0 of 38 failing), every screen checklist ticked, the 15 flow checks pass by hand in both languages, placeholders replaced, decisions recorded.
