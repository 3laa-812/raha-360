# 02 · Doctor forgot password

|              |                                                              |
| ------------ | ------------------------------------------------------------ |
| Route        | `/{locale}/doctor/forgot-password`                           |
| Figma frame  | `405:1513` "Forgot Password - Doctor Dashboard", 1280 × 1024 |
| Layout       | Two equal panels, **50% form / 50% illustration panel**      |
| Frame shadow | `0 2px 6px rgba(0,0,0,0.06)`                                 |

**This layout is different from the login.** The login has a blue hero at 60%; this screen has a
light grey panel at 50%. They must not share one layout component with the same styling.

In Arabic the form is on the right and the grey panel on the left. English mirrors.

## Form panel (`405:1514`)

| Property   | Value                                                        |
| ---------- | ------------------------------------------------------------ |
| Size       | 640 × 1024                                                   |
| Background | `#FFFFFF`                                                    |
| Padding    | 120px horizontal                                             |
| Alignment  | Content vertically centred, aligned to the inline-start edge |

Container `405:1515`: max width 400, height 298, vertical stack, **gap 32**.

| #   | Element                   | Spec                                                                                                                                                                                 |
| --- | ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | Back link `405:1516`      | Row, gap 8. Text `العودة لتسجيل الدخول`: Cairo Regular 13/20, `#6C7278`. Arrow icon `405:1519` 16 × 16 on the inline-start side (pointing right in Arabic). Goes to `/doctor/login`. |
| 2   | Header `405:1521` (gap 8) | Title `استعادة كلمة المرور`: Cairo Bold 24/32, `#191C1E`. Subtitle `أدخل بريدك الإلكتروني وسنرسل لك رابط إعادة التعيين`: Cairo Regular 14/22, `#6C7278`.                             |
| 3   | Form `405:1526`           | Padding-top 8, gap 24                                                                                                                                                                |

### Email field `405:1527` (gap 4)

| Element          | Spec                                                                                                                                        |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Label `405:1529` | Cairo **Regular** 13/20, `#414753`. `البريد الإلكتروني`                                                                                     |
| Input `405:1531` | Height 48, fill `#FFFFFF` (not tinted), border 1px `#E5E7EB`, radius 8. Padding 13px on the end side, 41px on the icon side, 11px vertical. |
| Placeholder      | Cairo Regular 14, `#9CA3AF`, aligned to the inline-start. `example@clinic.com`                                                              |
| Icon `405:1535`  | Mail, 20 × 16, inline-start side, 12px from the edge                                                                                        |

### Submit button `405:1536`

| Property | Value                                                                      |
| -------- | -------------------------------------------------------------------------- |
| Size     | 48 × full                                                                  |
| Fill     | `#086ED7`                                                                  |
| Radius   | 8                                                                          |
| Shadow   | `0 2px 6px rgba(0,0,0,0.06)`                                               |
| Text     | Cairo SemiBold 18/24, white, centred. `إرسال رابط الاستعادة`. **No icon.** |

## Illustration panel (`405:1538`)

| Property                    | Value                                                                                                                                                                                              |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Size                        | 640 × 1024                                                                                                                                                                                         |
| Background                  | `#F2F4F6`, overflow clipped                                                                                                                                                                        |
| Background image `405:1540` | Stock abstract medical image of flowing blue lines. `mix-blend-mode: multiply`, 80% opacity, scaled to 293.62% of the panel width and offset −96.81% so a crop fills the panel. Export from Figma. |
| Overlay `405:1541`          | Centred column, padding 24                                                                                                                                                                         |

| #   | Overlay element    | Spec                                                                                                                                                    |
| --- | ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Circle `405:1543`  | 80 × 80, white, shadow `0 2px 6px rgba(0,0,0,0.06)`, margin-bottom 24. Icon `405:1544` 33.33 (medical briefcase, `#086ED7`)                             |
| 2   | Heading `405:1548` | `إدارة طبية متقدمة`: Cairo Bold 24/32, `#191C1E`, centred, margin-bottom 8                                                                              |
| 3   | Text `405:1550`    | `نظام متكامل لتنظيم مواعيدك، سجلات المرضى، واستشاراتك بكل سهولة وأمان.` Cairo Regular 14/22, `#6C7278`, centred, max width 300 plus 17.2px side padding |

The exported frame shows a blurred word "Forgot password" inside the background image.
This is part of the stock image. Ask design for a clean export.

## States

| State                    | Source        | Spec                                                                                                                                                                                                                                                                                                                                   |
| ------------------------ | ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Default                  | Figma         | As above                                                                                                                                                                                                                                                                                                                               |
| Focus, error, submitting | **(derived)** | Same rules as the login screen                                                                                                                                                                                                                                                                                                         |
| Success                  | **(derived)** | Not designed. Replace the form with: a 48px circle `#D9F7EA` holding a mail-check icon in `#0B6B4B`; title `تحقق من بريدك الإلكتروني` (Cairo Bold 24/32); body `إذا كان هناك حساب مرتبط بالبريد {email}، فقد أرسلنا إليه رابطًا لإعادة تعيين كلمة المرور.` (Cairo 14/22, `#6C7278`); the back link below. Keep the illustration panel. |

## Behaviour

- Email required and must be valid.
- The request always shows the success state, whether or not the email exists (no account enumeration).
- A signed-in doctor who opens this page is redirected to `/doctor`.

## Acceptance checklist

- [x] Two panels of equal width (640 each at 1280)
- [x] The form panel is white, the illustration panel is `#F2F4F6` with the multiplied image
- [x] Input fill is white, not `#F8F9FC`
- [x] Label is Regular 13/20, not Medium 16
- [x] The button has **no** arrow icon and uses the `0 2px 6px` shadow
- [x] Back link, title, subtitle and form are aligned to the same edge
- [x] Circle, heading and paragraph on the grey panel are centred
