# 09 · QA checklist and gap audit

## 1. How to verify a screen

1. Open the Figma frame (node in the README table) and the running page side by side at **1280px** wide, Arabic locale.
2. Overlay the screenshot on the frame (Figma export at 1×). Allow ±1px for text rendering.
3. For each element in the screen spec, compare size, position, colour and font. The per-screen checklists in docs 01 to 05 list the details most likely to drift.
4. Repeat in English; the layout must be the exact mirror image.
5. Run the flows in section 4.

## 2. Gap audit: the code shipped earlier vs the design

The earlier phase 1 delivery (`raha-360-web.zip` + `raha-360-phase1.zip`) built all six screens
with working logic, but it was styled from the brief's six tokens and generic sizes, **before the Figma frames were read**.
The behaviour is fine. The visuals do not yet match. Differences found by comparing the shipped code to the frames:

### Applies to every screen

| #   | Shipped                                              | Design                                                          | Fix                                                 |
| --- | ---------------------------------------------------- | --------------------------------------------------------------- | --------------------------------------------------- |
| G1  | Brief palette (`#0861D7`, neutral greys, white page) | Measured palette, tinted page fills ([00](00-design-tokens.md)) | Apply the token set                                 |
| G2  | One input height (44) and fill (white) everywhere    | 48 / 48 / 42 / 44 with a different fill and border per screen   | Four input variants ([06](06-shared-components.md)) |
| G3  | One label style (14 Medium)                          | 16 Medium, 13 Regular, 13 Bold depending on screen              | Per-variant labels                                  |
| G4  | One button (48, 16px text, no icon, no shadow)       | Five button variants with 18px or 14px text, icons and shadows  | Five button variants                                |
| G5  | Language and theme buttons on every auth page        | Not drawn on any auth frame                                     | Remove or confirm placement (D3)                    |
| G6  | Inter not used                                       | Inter for the timer, masked phone, password dots                | Add Inter for numerals                              |
| G7  | Lock icon missing on password fields; user icon 16px | Lock on doctor and admin login (13.33 × 17.5); user icon 13.33  | Add lock, fix sizes                                 |
| G8  | Generic library icons                                | Specific SVGs per node                                          | Export from Figma                                   |

### Doctor login

| #   | Shipped                                | Design                                                               |
| --- | -------------------------------------- | -------------------------------------------------------------------- |
| L1  | 50 / 50 grid                           | 60 / 40 (768 / 512)                                                  |
| L2  | Gradient `#0861D7 → #064496` (`to-br`) | `#086ED7 → #054A8F` at 135.36°                                       |
| L3  | Brand text 30px with no icon           | 24/32 Bold with −0.6px tracking and a 30px briefcase icon            |
| L4  | Hero heading 24px SemiBold             | 28/35 Bold, 32px space above                                         |
| L5  | Hero paragraph 16px at 90% white       | 18/28 at 80% white, 448px wide                                       |
| L6  | Two decorative circles (invented)      | "Abstract medical pattern" layer at 10% opacity (empty in Figma, D5) |
| L7  | No panel shadow                        | `0 0 20px rgba(0,0,0,0.05)` on the form panel                        |
| L8  | Subtitle `#4F4F4F`                     | `#6C7278`                                                            |
| L9  | Footer: one 14px sentence              | 16px sentence plus a 12px copyright and terms line                   |
| L10 | Inputs white                           | Filled `#F8F9FC`                                                     |

### Doctor forgot password

| #   | Shipped                                            | Design                                                                       |
| --- | -------------------------------------------------- | ---------------------------------------------------------------------------- |
| F1  | Reuses the blue hero layout from the login         | Different layout: 50 / 50, white form panel and `#F2F4F6` illustration panel |
| F2  | No illustration panel                              | Image, 80px circle, heading and text                                         |
| F3  | Subtitle `أدخل بريدك وسنرسل لك رابط إعادة التعيين` | `أدخل بريدك الإلكتروني وسنرسل لك رابط إعادة التعيين`                         |
| F4  | Back link 14px                                     | 13/20 `#6C7278`                                                              |
| F5  | Button with the login's styling                    | `0 2px 6px` shadow, no icon                                                  |
| F6  | Placeholder `#878686`                              | `#9CA3AF`                                                                    |

### OTP

| #   | Shipped                                     | Design                                                   |
| --- | ------------------------------------------- | -------------------------------------------------------- |
| O1  | Card max width 448                          | 480                                                      |
| O2  | Boxes 48 × 48                               | 56 × 56                                                  |
| O3  | Page uses the generic canvas colour         | `#F7F8FA`                                                |
| O4  | Card shadow `shadow-card`                   | `0 2px 12px rgba(0,0,0,0.06)`                            |
| O5  | Email title `تأكيد البريد الإلكتروني`       | `تأكيد البريد الالكتروني`                                |
| O6  | Value (phone and email) in the same style   | Phone in Inter 14 `#191C1E`, email in Cairo 14 `#818181` |
| O7  | Timer in the muted grey, Cairo              | Inter Medium 14 `#9CA3AF`                                |
| O8  | Icon changes between variants               | Smartphone icon on both                                  |
| O9  | Resend link greyed out while the timer runs | Blue (`#086ED7`), inactive via `aria-disabled`           |

### Admin login

| #   | Shipped                                        | Design                                                             |
| --- | ---------------------------------------------- | ------------------------------------------------------------------ |
| A1  | Card max width 448                             | 611                                                                |
| A2  | Top bar 4px in primary                         | 4px `#0056AC`                                                      |
| A3  | Icon circle in the pale primary tint           | `#D6E3FF` with the shield-person icon                              |
| A4  | Title 20px Bold                                | 24/31.2 SemiBold `#191C22`                                         |
| A5  | Badge: pill, warning tint                      | 6px radius, `rgba(255,219,203,0.3)`, text `#933E00`, 13px SemiBold |
| A6  | Labels 14 Medium                               | 13/18 Bold `#191C22`                                               |
| A7  | Inputs 44 high, neutral border                 | 42 high, `#C1C6D5` border, 16px placeholder                        |
| A8  | Forgot link at the **start** (right in Arabic) | At the **end** (left in Arabic), 13 SemiBold `#0056AC`             |
| A9  | Button 48 with no icon                         | 48 with a 12px arrow icon, no shadow                               |
| A10 | Footer 12px regular with no icon               | 12/16 Bold, 0.6px tracking, info icon                              |

### Admin password reset

| #   | Shipped                                                   | Design                                                    |
| --- | --------------------------------------------------------- | --------------------------------------------------------- |
| R1  | Title 20px Bold                                           | 32/38.4 Bold, −0.64px tracking                            |
| R2  | Subtitle `لضمان أمان حسابك`                               | `لضمان أمن حسابك`                                         |
| R3  | Card max width 448, same                                  | 448, but padding 33 and 24 gap                            |
| R4  | Inputs 44 with neutral border and the generic placeholder | 44, `#C1C6D5` border, Inter dots                          |
| R5  | Requirements box on a grey fill with a solid border       | `#F2F3FC` fill, half-opacity `#C1C6D5` border, padding 17 |
| R6  | Button 48, 16px text, no icon                             | 44, 14/20 Bold, 13.33px icon, 1px shadow                  |
| R7  | Icon circle in the pale primary tint with a shield        | `rgba(8,110,215,0.10)` circle with a lock-reset icon      |

Counts: 8 global, 10 doctor login, 6 forgot, 9 OTP, 10 admin login, 7 reset. **50 differences.**
Logic, routing, validation, session and RBAC behaviour have no known gaps (36 browser checks passed in the earlier delivery).

## 3. Responsive and derived rules

Figma only has 1280px frames. These rules are **proposals** and should be confirmed with design.

| Breakpoint  | Doctor login                                                        | Forgot password                                                        | Centred cards                                   |
| ----------- | ------------------------------------------------------------------- | ---------------------------------------------------------------------- | ----------------------------------------------- |
| ≥ 1024      | As designed                                                         | As designed                                                            | As designed                                     |
| 768 to 1023 | Hero panel narrows to 50%                                           | 50 / 50 stays                                                          | Card keeps its width                            |
| < 768       | Hero hidden; form fills the width with the wordmark above the title | Illustration panel hidden; form fills the width, horizontal padding 24 | Card width `100% − 32px`; admin card padding 24 |

| Rule                 | Value                                          |
| -------------------- | ---------------------------------------------- |
| Minimum touch target | 40 × 40 (eye toggle, resend, links)            |
| Focus ring           | 2px, primary colour at 40% opacity, 2px offset |
| Reduced motion       | Disable spinner easing and transitions         |
| Error colour         | `#DC2626` text, `#FEF2F2` banner               |
| Success colour       | `#0B6B4B` on `#D9F7EA`                         |

## 4. Flow checks (functional)

| #   | Check                                                                                                      |
| --- | ---------------------------------------------------------------------------------------------------------- |
| 1   | Opening `/doctor` or `/admin` signed out redirects to the matching login with `?next=`                     |
| 2   | Empty submit on each form shows the required errors, one per field                                         |
| 3   | Wrong password shows the translated message, same text for an unknown user                                 |
| 4   | Show-password toggle reveals and hides the value                                                           |
| 5   | Doctor login with the mock account reaches `/doctor`; logout returns to login                              |
| 6   | A doctor session cannot open `/admin`, and an admin session cannot open `/doctor`                          |
| 7   | `?next=//evil.com` is ignored after login                                                                  |
| 8   | Forgot password shows the success state for any valid email                                                |
| 9   | OTP: typing advances, Backspace goes back, paste fills all boxes, resend is disabled during the 30 seconds |
| 10  | OTP with an incomplete code does not proceed                                                               |
| 11  | Each of the four admin roles sees exactly its own menu                                                     |
| 12  | `new@raha360.com` is forced to `/admin/reset-password` and cannot reach `/admin` until it succeeds         |
| 13  | Reset: rules update as you type; mismatch, same-as-current and wrong temporary password are rejected       |
| 14  | After a successful reset `/admin/reset-password` redirects to `/admin`                                     |
| 15  | English renders left-to-right with the layout mirrored; Arabic renders right-to-left                       |

All 15 checks are automated in `tests/e2e/auth.spec.ts` (check 15 asserts the `dir` attribute; the mirrored visual layout is verified by eye and by the visual suite). Run them by hand once at the end as well.

## 5. Definition of done

- Every checklist in docs 01 to 05 passes against the Figma frame at 1280px, in Arabic.
- All 15 flow checks pass.
- The gap audit in section 2 has no open items, or each open item has an owner and a reason.
- Decisions D1 to D5 in the README are answered.
- Typecheck, lint and production build pass.
