# 01 · Doctor login

|                 |                                                       |
| --------------- | ----------------------------------------------------- |
| Route           | `/{locale}/doctor/login`                              |
| Figma frame     | `405:1551` "Login - Doctor Dashboard", 1280 × 1024    |
| Layout          | Two-column grid, **60% brand panel / 40% form panel** |
| Page background | `#F8F9FC`                                             |

In Arabic the form panel is on the right and the brand panel on the left. In English (proposed)
the whole layout mirrors: form on the left, brand panel on the right.

## Structure

```
┌──────────────────────────── 1280 ────────────────────────────┐
│  Brand panel · 768 (60%)          │  Form panel · 512 (40%)   │
│  gradient, white text             │  white, shadow            │
│                                   │                           │
│          [Raha 360 ▣]             │      Title                │
│     Heading                       │      Subtitle             │
│     Paragraph                     │      Email/licence field  │
│                                   │      Password field       │
│                                   │      Button               │
│                                   │      ───────────          │
│                                   │      Footer               │
└───────────────────────────────────────────────────────────────┘
```

## Brand panel (`405:1552`)

| Property                   | Value                                                                                                             |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Size                       | 768 × 1024 (60% width, full height)                                                                               |
| Background                 | `linear-gradient(135.36deg, #086ED7 0%, #054A8F 100%)`                                                            |
| Padding                    | 48px vertical, 123.2px horizontal                                                                                 |
| Alignment                  | Content vertically centred, aligned to the panel's inline-start edge (right in Arabic)                            |
| Overflow                   | clipped                                                                                                           |
| Pattern overlay `405:1553` | "Abstract Medical Pattern Overlay", 10% opacity, covers the panel. The layer is empty in Figma (see decision D5). |

Content block `405:1556`: max width 512, vertical stack, gap 16, aligned to inline-start.

| #   | Element              | Spec                                                                                                                                                                                                                                         |
| --- | -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Wordmark row         | Row, gap 8, items centred. Wordmark text `Raha 360` (English, even on the Arabic page): Cairo Bold 24/32, tracking −0.6px, white. Icon `405:1560` 30 × 30, white (medical briefcase), placed on the inline-start side of the text in Arabic. |
| 2   | Heading `405:1563`   | Padding-top 32. Cairo Bold 28/35, white. Text: `بوابة الأطباء — راحة 360`                                                                                                                                                                    |
| 3   | Paragraph `405:1565` | Width 448 (max 448). Cairo Regular 18/28, `rgba(255,255,255,0.8)`. Text: `إدارة عياداتك ومرضاك في مكان واحد. وصول سريع وآمن إلى سجلات المرضى والمواعيد والتقارير المالية.` The line break after "إلى" in Figma is a wrap, not a hard break.  |

## Form panel (`405:1566`)

| Property   | Value                            |
| ---------- | -------------------------------- |
| Size       | 512 × 1024 (40% width)           |
| Background | `#FFFFFF`                        |
| Shadow     | `0 0 20px rgba(0,0,0,0.05)`      |
| Padding    | 40px vertical, 60.8px horizontal |
| Alignment  | Content vertically centred       |

Container `405:1567`: max width 400 (measured 390.4), height 448.5, vertical stack, **gap 32**.

### Header `405:1568` (gap 8)

| Element             | Spec                                                                  |
| ------------------- | --------------------------------------------------------------------- |
| Title `405:1570`    | Cairo Bold 24/32, `#191C1E`. `تسجيل الدخول`                           |
| Subtitle `405:1572` | Cairo Regular 16/24, `#6C7278`. `أدخل بياناتك للوصول إلى لوحة التحكم` |

### Form `405:1573` (gap 24)

**Field 1, email or licence number** `405:1574` (label and input, gap 4)

| Element          | Spec                                                                                                                         |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Label `405:1576` | Cairo Medium 16/24, `#414753`. `البريد الإلكتروني أو رقم الرخصة`                                                             |
| Input `405:1578` | Height 48, fill `#F8F9FC`, border 1px `#E5E7EB`, radius 8. Padding: 41px on the icon side, 17px on the other, 11px vertical. |
| Placeholder      | Cairo Regular 14, `#6B7280`. `name@example.com`                                                                              |
| Icon `405:1582`  | User (outline person), 13.33 × 13.33, on the **inline-start** side, 12px from the edge                                       |

**Field 2, password** `405:1584` (gap 4)

| Element               | Spec                                                                                      |
| --------------------- | ----------------------------------------------------------------------------------------- |
| Label row `405:1585`  | Label and link on one row, space between. Label at inline-start, link at inline-end.      |
| Label `405:1589`      | Cairo Medium 16/24, `#414753`. `كلمة المرور`                                              |
| Link `405:1587`       | Cairo Regular 16/24, `#086ED7`. `هل نسيت كلمة المرور؟` Goes to `/doctor/forgot-password`. |
| Input `405:1591`      | Height 48, fill `#F8F9FC`, border 1px `#E5E7EB`, radius 8, padding 41px on both sides     |
| Placeholder           | Cairo Regular 14, `#6B7280`. `••••••••`                                                   |
| Lock icon `405:1595`  | 13.33 × 17.5, **inline-start** side, 12px from the edge                                   |
| Eye toggle `405:1597` | Eye-off icon 18.33 × 16.5, **inline-end** side, 12px from the edge, vertical padding 10px |

**Submit button** `405:1600`

| Property       | Value                                                            |
| -------------- | ---------------------------------------------------------------- |
| Height × width | 48 × full                                                        |
| Fill           | `#086ED7`                                                        |
| Radius         | 8                                                                |
| Shadow         | `0 1px 1px rgba(0,0,0,0.05)`                                     |
| Content        | Gap 8, centred: text then arrow icon `405:1601` (16 × 16, white) |
| Text           | Cairo SemiBold 18/24, white. `تسجيل الدخول`                      |

### Footer `405:1605` (height 72.5)

| Element           | Spec                                                                                                                                           |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Rule              | Border-top 1px `#E5E7EB`, padding-top 25, gap 7.5                                                                                              |
| Line 1 `405:1606` | Centred, Cairo 16/24: `ليس لديك حساب؟ ` in Regular `#6C7278`, then link `تواصل مع فريق راحة 360 للتسجيل` in Medium `#086ED7`                   |
| Line 2 `405:1609` | Centred, Cairo Medium 12/16, `#727784`: `© 2024 راحة 360. جميع الحقوق محفوظة. الشروط والأحكام` ("الشروط والأحكام" is a link to the terms page) |

## Icons

| Node       | Icon                                                     | Size         |
| ---------- | -------------------------------------------------------- | ------------ |
| `405:1560` | Medical briefcase (brand mark), white                    | 30           |
| `405:1582` | User                                                     | 13.33        |
| `405:1595` | Lock                                                     | 13.33 × 17.5 |
| `405:1597` | Eye-off                                                  | 18.33 × 16.5 |
| `405:1601` | Arrow (drawn pointing right, not mirrored in the design) | 16           |

Export the original SVGs from these nodes rather than substituting library icons.

## States

| State            | Source        | Spec                                                                                  |
| ---------------- | ------------- | ------------------------------------------------------------------------------------- |
| Default          | Figma         | As above                                                                              |
| Focus            | **(derived)** | Input border `#086ED7`, 1px ring `#086ED7` at 20%                                     |
| Error            | **(derived)** | Border `#DC2626`; message below the field, Cairo 13/20, `#DC2626`                     |
| Submitting       | **(derived)** | Button disabled at 70% opacity with a 16px spinner replacing the arrow, `aria-busy`   |
| API error        | **(derived)** | Message above the button, Cairo 14/22, `#DC2626` on `#FEF2F2`, radius 8, padding 8 12 |
| Password visible | **(derived)** | Eye-off becomes eye, input type switches to text                                      |

## Behaviour

- Identifier accepts an email or a licence number. Required.
- Password required. Never trimmed.
- Success goes to the `next` query value if it is a safe same-app path, otherwise `/doctor`.
- A signed-in doctor who opens this page is redirected to `/doctor`.

## Acceptance checklist

- [ ] At 1280 × 1024 the brand panel is 768px wide and the form panel 512px
- [ ] Gradient is `#086ED7 → #054A8F` at 135.36°
- [ ] Form container is at most 400px wide with 32px between header, form and footer
- [ ] Both inputs are 48px high with the filled `#F8F9FC` background
- [ ] The user icon and lock icon are on the inline-start side, the eye on the inline-end side
- [ ] Button is 48px high, 18px SemiBold, with the arrow icon and the 1px shadow
- [ ] Footer shows both lines, including the copyright and terms line
- [ ] Wordmark reads `Raha 360` in Latin letters on the Arabic page, with the icon beside it
