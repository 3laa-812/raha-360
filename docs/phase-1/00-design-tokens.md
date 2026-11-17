# 00 · Design tokens (measured from Figma)

All values come from the six auth frames. Hex values are exact. Nothing here is rounded.

## Palette

### Brand and accents

| Token                  | Hex                                           | Used for                                                        | Nodes                                                   |
| ---------------------- | --------------------------------------------- | --------------------------------------------------------------- | ------------------------------------------------------- |
| `primary`              | `#086ED7`                                     | Buttons (all five screens), links on doctor screens, OTP resend | `405:1600`, `405:1536`, `405:1636`, `439:91`, `439:938` |
| `primary-gradient-end` | `#054A8F`                                     | Doctor login hero gradient end                                  | `405:1552`                                              |
| `primary-tint`         | `rgba(8,110,215,0.10)` = `#E6F0FB` on white   | Icon circles on OTP and password reset                          | `405:1615`, `439:879`                                   |
| `admin-accent`         | `#0056AC`                                     | Admin login top bar, admin "forgot password" link               | `439:53`, `439:89`                                      |
| `admin-logo-bg`        | `#D6E3FF`                                     | Admin login logo circle                                         | `439:56`                                                |
| `badge-bg`             | `rgba(255,219,203,0.30)` = `#FFF4EF` on white | "Internal use only" badge                                       | `439:62`                                                |
| `badge-text`           | `#933E00`                                     | Badge text                                                      | `439:63`                                                |

### Text

| Token                    | Hex                      | Used for                                               | Contrast on white                      |
| ------------------------ | ------------------------ | ------------------------------------------------------ | -------------------------------------- |
| `text-heading` (doctor)  | `#191C1E`                | Doctor screen titles                                   | 17.1:1                                 |
| `text-heading` (admin)   | `#191C22`                | Admin titles, admin labels                             | 17.1:1                                 |
| `text-label`             | `#414753`                | Field labels, requirement items, reset subtitle        | 9.3:1                                  |
| `text-secondary`         | `#6C7278`                | Subtitles, back link, footer sentence, OTP helper text | 4.9:1                                  |
| `text-placeholder`       | `#6B7280`                | Placeholders on login, admin, reset                    | 4.8:1                                  |
| `text-placeholder-light` | `#9CA3AF`                | Forgot-password placeholder, OTP timer                 | **2.5:1**                              |
| `text-footer`            | `#727784`                | Copyright line, admin footer note                      | 4.5:1                                  |
| `text-otp-target`        | `#818181`                | Email address on OTP email screen                      | **3.9:1**                              |
| `text-on-primary`        | `#FFFFFF`                | Button text, hero heading                              | 5.0:1 on `#086ED7`                     |
| `text-on-primary-muted`  | `rgba(255,255,255,0.80)` | Hero paragraph                                         | 3.8:1 at the light end of the gradient |

### Surfaces and borders

| Token                 | Hex                      | Used for                                              |
| --------------------- | ------------------------ | ----------------------------------------------------- |
| `surface`             | `#FFFFFF`                | Cards, form panels, white inputs                      |
| `bg-doctor-login`     | `#F8F9FC`                | Login grid background and login input fill            |
| `bg-otp`              | `#F7F8FA`                | OTP page background                                   |
| `bg-forgot-panel`     | `#F2F4F6`                | Forgot-password brand panel                           |
| `bg-admin-login`      | `#F2F3FC`                | Admin login page background                           |
| `bg-admin-reset`      | `#F9F9FF`                | Password reset page background                        |
| `bg-requirements`     | `#F2F3FC`                | Password requirements box fill                        |
| `border-doctor`       | `#E5E7EB`                | Doctor inputs, OTP boxes, OTP card, login footer rule |
| `border-admin`        | `#C1C6D5`                | Admin and reset inputs and cards, admin footer rule   |
| `border-requirements` | `rgba(193,198,213,0.50)` | Requirements box                                      |

### Gradient

Doctor login hero: `linear-gradient(135.36deg, #086ED7 0%, #054A8F 100%)`

## Brief tokens vs Figma

The brief lists six tokens. The frames use these related but different values.

| Brief token | Brief hex | Closest Figma value(s)  | Figma hex                                             | Gap                                        |
| ----------- | --------- | ----------------------- | ----------------------------------------------------- | ------------------------------------------ |
| Primary     | `#0861D7` | Primary action          | `#086ED7`                                             | Green channel differs by 13 (`61` vs `6E`) |
| Black Text  | `#101010` | Doctor / admin headings | `#191C1E` / `#191C22`                                 | Figma is lighter and slightly blue         |
| Dark Gray   | `#4F4F4F` | Labels / secondary text | `#414753` / `#6C7278`                                 | Two different Figma greys                  |
| Mid Gray    | `#878686` | Placeholders            | `#6B7280` / `#9CA3AF`                                 | Two different Figma greys                  |
| Light Gray  | `#F0F0F0` | Page and panel fills    | `#F8F9FC`, `#F7F8FA`, `#F2F4F6`, `#F2F3FC`, `#F9F9FF` | Five tinted fills, none neutral            |
| Light Text  | `#FAFAFA` | Text on blue            | `#FFFFFF` and `rgba(255,255,255,0.8)`                 | Figma uses pure white                      |

**Decision D1/D2.** Using only the six brief tokens will visibly change these screens:
the greys become neutral instead of blue-tinted, and the primary shifts slightly.
To match Figma, adopt the measured palette above. The six brief tokens can stay as the
named brand set for the rest of the product, with the measured values as the auth-screen palette.
`#0861D7` and `#086ED7` are almost indistinguishable, but they are not equal, so pick one and apply it everywhere.

## Typography

Fonts: **Cairo** (Arabic and Latin text) and **Inter** (numerals only: the OTP timer,
the masked phone number, the password dots on the reset screen).
Weights used: Cairo 400, 500, 600, 700. Inter 500.

| Style       | Size / line height | Weight                              | Tracking              | Used for                                                                |
| ----------- | ------------------ | ----------------------------------- | --------------------- | ----------------------------------------------------------------------- |
| display     | 32 / 38.4          | Bold 700                            | −0.64px               | Password reset title                                                    |
| hero        | 28 / 35            | Bold 700                            | none                  | Doctor login hero heading                                               |
| title       | 24 / 32            | Bold 700                            | none                  | Doctor screen titles, OTP title, brand wordmark (−0.6px)                |
| title-admin | 24 / 31.2          | SemiBold 600                        | none                  | Admin login title                                                       |
| lead        | 18 / 28            | Regular 400                         | none                  | Hero paragraph                                                          |
| button      | 18 / 24            | SemiBold 600                        | none                  | Primary buttons (admin login: line height 25.2)                         |
| body        | 16 / 24            | Regular 400, Medium 500 for labels  | none                  | Doctor login labels, subtitle, links, footer sentence; admin input text |
| body-sm     | 14 / 22            | Regular 400                         | none                  | Forgot subtitle, OTP helper text, input text on doctor screens          |
| body-sm-20  | 14 / 20            | Regular 400                         | none                  | Password reset subtitle                                                 |
| caption     | 13 / 20            | Regular 400, Medium 500             | none                  | Forgot label, back link, OTP resend                                     |
| caption-18  | 13 / 18            | Regular 400, SemiBold 600, Bold 700 | none                  | Admin labels, requirements, badge, admin link                           |
| micro       | 12 / 16            | Medium 500 or Bold 700              | 0.6px on admin footer | Copyright line, admin footer note                                       |
| button-sm   | 14 / 20            | Bold 700                            | none                  | Password reset button                                                   |
| numeral     | 14 / 20            | Inter Medium 500                    | −0.14px               | OTP timer, masked phone number                                          |

## Spacing and sizes

Gaps used between stacked elements: 4, 6, 7.5, 8, 16, 20, 24, 32. Panel paddings: 24, 33, 40, 48, 120, 123.2.

| Element       | Size                                                                   |
| ------------- | ---------------------------------------------------------------------- |
| Input height  | 48 (doctor login, forgot), 42 (admin login), 44 (password reset)       |
| Button height | 48 (doctor, OTP, admin login), 44 (password reset)                     |
| OTP box       | 56 × 56, gap 8                                                         |
| Icon circle   | 80 (forgot panel), 64 (OTP, reset), 48 (admin logo)                    |
| Card width    | 480 (OTP), 611 (admin login), 448 (reset), max form width 400 (doctor) |

## Radii and borders

| Element                                      | Radius |
| -------------------------------------------- | ------ |
| Inputs, buttons, OTP boxes, requirements box | 8px    |
| Cards (OTP, admin, reset)                    | 12px   |
| Admin badge                                  | 6px    |
| Icon circles                                 | 9999px |

Borders are always 1px solid.

## Shadows

| Element                                          | Shadow                        |
| ------------------------------------------------ | ----------------------------- |
| Doctor login form panel                          | `0 0 20px rgba(0,0,0,0.05)`   |
| Doctor login button, reset button, reset card    | `0 1px 1px rgba(0,0,0,0.05)`  |
| Forgot frame, forgot button, forgot brand circle | `0 2px 6px rgba(0,0,0,0.06)`  |
| OTP card                                         | `0 2px 12px rgba(0,0,0,0.06)` |
| Admin login card                                 | `0 1px 2px rgba(0,0,0,0.05)`  |

## Proposed CSS variables

Use space-separated RGB so opacity modifiers work. Names are proposals.

```css
:root {
  --primary: 8 110 215; /* #086ED7  (D1: brief says #0861D7) */
  --primary-deep: 5 74 143; /* #054A8F  hero gradient end */
  --admin-accent: 0 86 172; /* #0056AC */
  --admin-logo-bg: 214 227 255; /* #D6E3FF */
  --badge-text: 147 62 0; /* #933E00 */

  --heading-doctor: 25 28 30; /* #191C1E */
  --heading-admin: 25 28 34; /* #191C22 */
  --text-label: 65 71 83; /* #414753 */
  --text-secondary: 108 114 120; /* #6C7278 */
  --text-placeholder: 107 114 128; /* #6B7280 */
  --text-placeholder-light: 156 163 175; /* #9CA3AF */
  --text-footer: 114 119 132; /* #727784 */

  --bg-login: 248 249 252; /* #F8F9FC */
  --bg-otp: 247 248 250; /* #F7F8FA */
  --bg-forgot-panel: 242 244 246; /* #F2F4F6 */
  --bg-admin: 242 243 252; /* #F2F3FC */
  --bg-reset: 249 249 255; /* #F9F9FF */
  --border-doctor: 229 231 235; /* #E5E7EB */
  --border-admin: 193 198 213; /* #C1C6D5 */
}
```

## Dark mode

Not designed. No Figma frame has a dark variant. The auth screens ship light-only until design provides one.

## Accessibility notes on the design itself

Four design colours fall below 4.5:1 for normal text. Keep them for the design match, but flag them to design:

| Colour                               | Where                           | Ratio | Suggested fix       |
| ------------------------------------ | ------------------------------- | ----- | ------------------- |
| `#9CA3AF`                            | OTP timer, forgot placeholder   | 2.5:1 | Darken to `#6B7280` |
| `#818181`                            | Email address on OTP email      | 3.9:1 | Use `#6C7278`       |
| `rgba(255,255,255,0.8)` on `#086ED7` | Hero paragraph at the light end | 3.8:1 | Use 90% white       |
| `#6C7278` on `#F2F4F6`               | Forgot brand panel text         | 4.4:1 | Use `#414753`       |
