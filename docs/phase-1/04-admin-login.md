# 04 · Admin login

|                 |                                                     |
| --------------- | --------------------------------------------------- |
| Route           | `/{locale}/admin/login`                             |
| Figma frame     | `439:51` "Admin Login - Internal Tool", 1280 × 1005 |
| Layout          | Single centred card                                 |
| Page background | `#F2F3FC`, 16px padding around the card             |

## Card (`439:52`)

| Property         | Value                                                          |
| ---------------- | -------------------------------------------------------------- |
| Width            | **611** (fixed)                                                |
| Height           | 537                                                            |
| Background       | `#FFFFFF`                                                      |
| Border           | 1px `#C1C6D5`                                                  |
| Radius           | 12                                                             |
| Shadow           | `0 1px 2px rgba(0,0,0,0.05)`                                   |
| Padding          | 33 top, 25 left and right, 25 bottom (includes the 1px border) |
| Gap              | 32 between header, form and footer                             |
| Overflow         | clipped                                                        |
| Top bar `439:53` | 4px high, full width, `#0056AC`, pinned to the top edge        |

Content width inside the card: 561.

## Header (`439:54`, 561 × 126, centred)

| #   | Element        | Spec                                                                                                                                         |
| --- | -------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Logo `439:55`  | 48 × 64 block: circle 48 × 48, fill `#D6E3FF`, with icon `439:57` 18.67 × 23.33 (shield with a person), plus 16 below                        |
| 2   | Title `439:61` | Padding-bottom 4. `لوحة تحكم راحة 360`: Cairo **SemiBold** 24/31.2, `#191C22`                                                                |
| 3   | Badge `439:62` | 150.8 × 26, fill `rgba(255,219,203,0.30)`, radius **6** (not a pill), padding 4 12. `للاستخدام الداخلي فقط`: Cairo SemiBold 13/18, `#933E00` |

## Form (`439:64`, gap 20)

### Email `439:65` (gap 6)

| Element        | Spec                                                                                                                            |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Label `439:67` | Cairo **Bold** 13/18, `#191C22`. `البريد الإلكتروني`                                                                            |
| Input `439:69` | **Height 42**, fill `#FFFFFF`, border 1px `#C1C6D5`, radius 8. Padding: 41px on the icon side, 13px on the other, 6px vertical. |
| Placeholder    | Cairo Regular **16**, `#6B7280`. `name@raha360.com`                                                                             |
| Icon `439:73`  | Mail, 16.67 × 13.33, inline-start side, 12px from the edge                                                                      |

### Password `439:74` (gap 6)

| Element              | Spec                                                                                                                                                                                   |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Label `439:76`       | Cairo Bold 13/18, `#191C22`. `كلمة المرور`                                                                                                                                             |
| Input `439:78`       | Height 42, same style as email, padding 41px on both sides                                                                                                                             |
| Placeholder          | Cairo Regular 16, `#6B7280`. `••••••••`                                                                                                                                                |
| Lock icon `439:82`   | 13.33 × 17.5, inline-start side, 12px from the edge                                                                                                                                    |
| Eye toggle `439:83`  | Eye-off icon 18.33 × 16.5, **inline-end** side, 12px from the edge                                                                                                                     |
| Forgot link `439:89` | Below the input, padding-top 4. Cairo **SemiBold** 13/18, `#0056AC`. `هل نسيت كلمة المرور؟` **Aligned to the inline-end** (the left edge in Arabic). Goes to `/admin/forgot-password`. |

### Submit `439:90` (padding-top 8)

| Property | Value                                               |
| -------- | --------------------------------------------------- |
| Size     | 48 × full (561)                                     |
| Fill     | `#086ED7`                                           |
| Radius   | 8                                                   |
| Shadow   | none                                                |
| Content  | Gap 8: arrow icon `439:92` 12 × 12 (white) and text |
| Text     | Cairo SemiBold 18/25.2, white. `تسجيل الدخول`       |

## Footer note (`439:96`, 561 × 33)

| Property      | Value                                                                                              |
| ------------- | -------------------------------------------------------------------------------------------------- |
| Rule          | Border-top 1px `#C1C6D5`, padding-top 17                                                           |
| Content       | Centred row, gap 6                                                                                 |
| Text          | Cairo **Bold** 12/16, `#727784`, tracking **0.6px**. `بيانات الدخول تُمنح فقط من قبل فريق الإدارة` |
| Icon `439:99` | Info, 11.67 × 11.67, next to the text                                                              |

## States

| State                                                 | Source        | Spec                                                                                                              |
| ----------------------------------------------------- | ------------- | ----------------------------------------------------------------------------------------------------------------- |
| Default                                               | Figma         | As above                                                                                                          |
| Focus, error, submitting, API error, password visible | **(derived)** | Same rules as [01-doctor-login.md](01-doctor-login.md#states), using `#0056AC` for the focus ring                 |
| Invalid credentials                                   | **(derived)** | `البريد الإلكتروني أو كلمة المرور غير صحيحة.` The message is the same whether the email or the password is wrong. |

## Behaviour

- No sign-up path. The footer note explains that credentials are issued by the admin team.
- After login, an admin whose account must change its password goes to `/admin/reset-password`; otherwise to `next` or `/admin`.
- A signed-in admin who opens this page is redirected to `/admin`.

## Acceptance checklist

- [x] Card is exactly 611px wide with a 4px `#0056AC` top bar
- [x] Title is SemiBold 24, badge is a 6px-radius rectangle, not a pill
- [x] Labels are Bold 13/18, inputs are 42px high with 16px placeholder text
- [x] Border colour is `#C1C6D5` everywhere on this screen
- [x] The forgot link sits at the inline-end under the password, SemiBold 13, `#0056AC`
- [x] Button is 48px high with a 12px arrow icon and **no** shadow
- [x] Footer note is Bold 12 with 0.6px tracking and an info icon
