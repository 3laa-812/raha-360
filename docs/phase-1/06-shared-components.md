# 06 · Shared components

The six frames use the same building blocks with **different values on each screen**.
That is a design inconsistency, but "match the design" means each screen keeps its own values.
Build one component per block with explicit variants, not one component with one look.

## Text field

Props: `variant`, `label`, `leadingIcon`, `trailingAction`, `error`, `hint`.

| Variant          | Screen          | Height | Fill      | Border    | Label                         | Placeholder               | Padding (icon side / other / vertical) |
| ---------------- | --------------- | ------ | --------- | --------- | ----------------------------- | ------------------------- | -------------------------------------- |
| `doctor-filled`  | Doctor login    | 48     | `#F8F9FC` | `#E5E7EB` | Cairo Medium 16/24 `#414753`  | Cairo 14 `#6B7280`        | 41 / 17 / 11                           |
| `doctor-outline` | Forgot password | 48     | `#FFFFFF` | `#E5E7EB` | Cairo Regular 13/20 `#414753` | Cairo 14 `#9CA3AF`        | 41 / 13 / 11                           |
| `admin`          | Admin login     | 42     | `#FFFFFF` | `#C1C6D5` | Cairo Bold 13/18 `#191C22`    | Cairo 16 `#6B7280`        | 41 / 13 / 6                            |
| `reset`          | Password reset  | 44     | `#FFFFFF` | `#C1C6D5` | Cairo Bold 13/18 `#191C22`    | Inter Medium 14 `#6B7280` | 13 / 13 / 13.5                         |

Common: radius 8, border 1px solid, label-to-input gap 4 (6 on admin login), input text is the same size as the placeholder.

Icon slots:

| Slot                            | Position          | Distance from edge |
| ------------------------------- | ----------------- | ------------------ |
| Leading icon (user, mail, lock) | Inline-start side | 12px               |
| Trailing action (eye toggle)    | Inline-end side   | 12px               |

Leading icons are 13.33 to 20px wide depending on the glyph (see [08](08-localization-rtl.md#icons)).
Reserve 41px of padding on any side that holds an icon.

## Password field

A text field with a trailing eye-off toggle. Type switches between `password` and `text`.
The toggle needs `aria-label` and `aria-pressed`, and a hit area of at least 40 × 40 even though the glyph is 18 × 16.5.
Leading lock icon: yes on doctor login and admin login, **no** on password reset.

## Button

Props: `size`, `shadow`, `icon`, `pending`.

| Screen          | Height | Padding                    | Text                   | Icon                   | Shadow                       |
| --------------- | ------ | -------------------------- | ---------------------- | ---------------------- | ---------------------------- |
| Doctor login    | 48     | n/a (full width)           | Cairo SemiBold 18/24   | Arrow 16, after text   | `0 1px 1px rgba(0,0,0,0.05)` |
| Forgot password | 48     | 11.5 top, 12.5 bottom      | Cairo SemiBold 18/24   | none                   | `0 2px 6px rgba(0,0,0,0.06)` |
| OTP next        | 48     | 12 vertical, 24 horizontal | Cairo SemiBold 18/24   | none                   | none                         |
| Admin login     | 48     | n/a                        | Cairo SemiBold 18/25.2 | Arrow 12, after text   | none                         |
| Password reset  | 44     | n/a                        | Cairo Bold 14/20       | Icon 13.33, after text | `0 1px 1px rgba(0,0,0,0.05)` |

Common: fill `#086ED7`, text white, radius 8, full width, content centred, gap 8 between text and icon.
Hover, active, disabled: **(derived)** hover `#0765C6` (about 8% darker than `#086ED7`), disabled 60% opacity, pending shows a spinner in place of the icon.

## OTP boxes

| Property      | Value                                                                                                                   |
| ------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Box           | 56 × 56, fill `#FFFFFF`, border 1px `#E5E7EB`, radius 8                                                                 |
| Gap           | 8, row centred                                                                                                          |
| Count         | Prop `length` (phone 4, email 5)                                                                                        |
| Direction     | Always `ltr`                                                                                                            |
| Digit         | **(derived)** Cairo SemiBold 24/32 `#191C1E`                                                                            |
| Behaviour     | Auto-advance, Backspace to previous, paste fills all, numeric keyboard, `autocomplete="one-time-code"` on the first box |
| Accessibility | Group `role="group"` with a label; each box `aria-label="رمز التحقق N"`                                                 |

## Icon circle

| Size | Used on                   | Fill                                        | Icon size                      |
| ---- | ------------------------- | ------------------------------------------- | ------------------------------ |
| 80   | Forgot illustration panel | `#FFFFFF` plus `0 2px 6px rgba(0,0,0,0.06)` | 33.33                          |
| 64   | OTP, password reset       | `rgba(8,110,215,0.10)`                      | 27.5 tall (OTP), 26.67 (reset) |
| 48   | Admin login               | `#D6E3FF`                                   | 18.67 × 23.33                  |

## Layouts

| Layout                 | Used by                 | Structure                                                               |
| ---------------------- | ----------------------- | ----------------------------------------------------------------------- |
| **Split hero**         | Doctor login            | Grid 60% hero (gradient, white text) / 40% white form panel with shadow |
| **Split illustration** | Forgot password         | Flex 50% / 50%: white form panel and `#F2F4F6` illustration panel       |
| **Centred card**       | OTP, admin login, reset | Page fill, 16px outer padding (24px on OTP), one card centred both ways |

Card variants:

| Card        | Width | Page fill | Border    | Radius | Shadow                        | Padding                          |
| ----------- | ----- | --------- | --------- | ------ | ----------------------------- | -------------------------------- |
| OTP         | 480   | `#F7F8FA` | `#E5E7EB` | 12     | `0 2px 12px rgba(0,0,0,0.06)` | header 24 24 16, content 0 24 24 |
| Admin login | 611   | `#F2F3FC` | `#C1C6D5` | 12     | `0 1px 2px rgba(0,0,0,0.05)`  | 33 25 25, 4px `#0056AC` top bar  |
| Reset       | 448   | `#F9F9FF` | `#C1C6D5` | 12     | `0 1px 1px rgba(0,0,0,0.05)`  | 33                               |

Below the card width plus padding the card shrinks to `100% − 32px` **(derived)**.

## Status banner (derived)

Not in Figma. Used for API errors above the submit button.

| Property | Value                  |
| -------- | ---------------------- |
| Fill     | `#FEF2F2`              |
| Text     | Cairo 14/22, `#DC2626` |
| Radius   | 8                      |
| Padding  | 8 12                   |
| Role     | `role="alert"`         |
