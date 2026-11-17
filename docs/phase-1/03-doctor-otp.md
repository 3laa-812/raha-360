# 03 · Doctor OTP verification

|                 |                                                                 |
| --------------- | --------------------------------------------------------------- |
| Route           | `/{locale}/doctor/verify?method=phone` or `?method=email`       |
| Figma frames    | `405:1612` phone (1280 × 1024) · `405:1638` email (1280 × 1028) |
| Phase 1 scope   | **UI only.** No code is sent or verified.                       |
| Page background | `#F7F8FA`                                                       |

Two variants of one card. The card is centred on the page, 296px of vertical space above and below in the frame.

## Card (`405:1613` phone, `405:1639` email)

| Property   | Value                                     |
| ---------- | ----------------------------------------- |
| Width      | 480 (fixed, max 480)                      |
| Height     | 432 (phone), 436 (email)                  |
| Background | `#FFFFFF`                                 |
| Border     | 1px `#E5E7EB`                             |
| Radius     | 12                                        |
| Shadow     | `0 2px 12px rgba(0,0,0,0.06)`             |
| Padding    | 1px (the border), content padded as below |

### Header `405:1614` (478 × 190, padding 24 24 16, gap 8, centred)

| #   | Element                | Spec                                                                                                                                    |
| --- | ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Icon circle `405:1615` | 64 × 64, fill `rgba(8,110,215,0.10)`, icon 18.75 × 27.5 (smartphone), `#086ED7`. **The same smartphone icon is used on both variants.** |
| 2   | Title                  | Padding-top 16. Cairo Bold 24/32, `#191C1E`, centred                                                                                    |
| 3   | Subtitle row           | Row, gap 4, centred, 14px. Sentence then value.                                                                                         |

| Variant | Title                     | Sentence                                                   | Value                                                                                                                                  |
| ------- | ------------------------- | ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Phone   | `تأكيد رقم الهاتف`        | `تم إرسال رمز التحقق إلى` (Cairo Regular 14/22, `#6C7278`) | `+20 1** *** **90` in Inter Medium 14/20, `#191C1E`, tracking −0.14px, isolated left-to-right (`<bdi dir="ltr">`). See the note below. |
| Email   | `تأكيد البريد الالكتروني` | same                                                       | `example@clinic.com` Cairo Medium 14, `#818181`                                                                                        |

Note the spelling `الالكتروني` (no hamza) in the email title. It is the design's text.

**Phone number in Figma is scrambled.** The Figma render shows `[90** *** **1 20+]` with literal brackets. The text is not
bidi-isolated, so the right-to-left paragraph reverses it. The intended value is the masked number `+20 1** *** **90`.
Render it isolated and left-to-right (as above); do **not** copy the reversed order or the brackets. This was checked by
rendering both side by side.

### Content `405:1623` (padding 0 24 24, gap 32)

**OTP boxes** `405:1624`

| Property   | Value                                                             |
| ---------- | ----------------------------------------------------------------- |
| Row        | Centred, gap 8, 430 wide                                          |
| Box        | **56 × 56**, fill `#FFFFFF`, border 1px `#E5E7EB`, radius 8       |
| Count      | **4 for phone, 5 for email**                                      |
| Digit text | Not drawn. **(derived)** Cairo SemiBold 24/32, `#191C1E`, centred |
| Direction  | Always left-to-right, even on the Arabic page                     |

**Resend block** `405:1629` (gap 8)

| Element | Spec                                                                                                                 |
| ------- | -------------------------------------------------------------------------------------------------------------------- |
| Line    | Centred. `لم يصلك الرمز؟ ` Cairo Regular 13/20, `#6C7278`, then button `إعادة الإرسال` Cairo Medium 13/20, `#086ED7` |
| Timer   | Centred, `00:30`, Inter Medium 14/20, `#9CA3AF`, tracking −0.14px                                                    |

**Next button** `405:1636`

| Property | Value                                          |
| -------- | ---------------------------------------------- |
| Size     | Full width (430) × 48                          |
| Padding  | 12px vertical, 24px horizontal                 |
| Fill     | `#086ED7`                                      |
| Radius   | 8                                              |
| Shadow   | none                                           |
| Text     | Cairo SemiBold 18/24, white, centred. `التالي` |

## States

| State                        | Source                                    | Spec                                                                                                                                                                                                                |
| ---------------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Default (empty, timer 00:30) | Figma                                     | As above                                                                                                                                                                                                            |
| Box focused                  | **(derived)**                             | Border `#086ED7`, 1px ring                                                                                                                                                                                          |
| Box filled                   | **(derived)**                             | Digit shown; focus moves to the next box                                                                                                                                                                            |
| Timer running                | Figma (colour), **(derived)** (behaviour) | Counts 00:30 down to 00:00 once per second. **Figma draws the resend link blue (`#086ED7`) while the timer shows**, so keep it blue and make it inactive with `aria-disabled="true"` and no action, not greyed out. |
| Timer finished               | **(derived)**                             | Timer hidden, resend link active and restarts the countdown                                                                                                                                                         |
| Incomplete code on submit    | **(derived)**                             | Boxes get a `#DC2626` border; message `أدخل الرمز كاملًا` below the boxes                                                                                                                                           |

## Behaviour (phase 1: UI only)

- Typing a digit moves focus to the next box; Backspace clears and moves back; paste fills all boxes.
- "Next" with a complete code navigates onward (to `next` or `/doctor`). No API call.
- Resend restarts the 30-second timer. No API call.
- Masked targets are placeholders. Do not put a real phone number or email in the URL.

## Worked example

A complete, tested implementation of this screen is in `reference-code/worked-example-otp/`
(`CenteredCardLayout`, 56px `OtpInput`, `AuthButton`, plus `messages.patch` for the email-title spelling). It passes the OTP layout tests and the OTP behaviour tests,
and was compared visually with the Figma export: card, boxes, spacing, type and button align.
The only visible difference is the placeholder smartphone icon, which is replaced by the Figma SVG in step S3.

## Acceptance checklist

- [x] Card is exactly 480px wide on the `#F7F8FA` page
- [x] Boxes are 56px with 8px gaps; 4 on phone, 5 on email
- [x] Both variants use the smartphone icon
- [x] Phone value is set in Inter, email value in Cairo `#818181`
- [x] Email title reads `تأكيد البريد الالكتروني`
- [x] Timer shows `00:30` in Inter `#9CA3AF`, resend link is blue and inactive while it counts
- [x] Phone number reads `+20 1** *** **90` left-to-right, without brackets
- [x] The Next button has no shadow
