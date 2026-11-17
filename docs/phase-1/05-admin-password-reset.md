# 05 · Admin mandatory password reset (first login)

|                 |                                                                |
| --------------- | -------------------------------------------------------------- |
| Route           | `/{locale}/admin/reset-password`                               |
| Figma frame     | `439:875` "Mandatory Password Reset - First Login", 1280 × 877 |
| Layout          | Single centred card                                            |
| Page background | `#F9F9FF`, 16px padding around the card                        |

## Card (`439:876`)

| Property   | Value                        |
| ---------- | ---------------------------- |
| Width      | **448** (fixed, max 448)     |
| Height     | 730                          |
| Background | `#FFFFFF`                    |
| Border     | 1px `#C1C6D5`                |
| Radius     | 12                           |
| Shadow     | `0 1px 1px rgba(0,0,0,0.05)` |
| Padding    | 33 (1px border plus 32)      |
| Gap        | 24 between header and form   |

No top bar and no admin logo on this screen.

## Header (`439:877`, 382 × 166, centred, gap 7.5)

| #   | Element            | Spec                                                                                                                                      |
| --- | ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Icon `439:878`     | 64 × 72 block: circle 64 × 64, fill `rgba(8,110,215,0.10)`, icon `439:880` 26.67 × 26.67 (lock with reset arrow, `#086ED7`), plus 8 below |
| 2   | Title `439:882`    | `تعيين كلمة مرور جديدة`: Cairo **Bold 32/38.4**, `#191C22`, tracking −0.64px                                                              |
| 3   | Subtitle `439:884` | `يجب تغيير كلمة المرور عند تسجيل الدخول للمرة الأولى لضمان أمن حسابك`: Cairo Regular 14/20, `#414753`, centred, 7.56px side padding       |

Note the word `أمن` (security) in the subtitle.

## Form (`439:885`, 382 × 474, gap 16)

Three password fields, each with label above (gap 4).

| Field               | Node      | Label                           |
| ------------------- | --------- | ------------------------------- |
| Current (temporary) | `439:886` | `كلمة المرور الحالية (المؤقتة)` |
| New                 | `439:896` | `كلمة المرور الجديدة`           |
| Confirm             | `439:906` | `تأكيد كلمة المرور الجديدة`     |

| Element     | Spec                                                                                                     |
| ----------- | -------------------------------------------------------------------------------------------------------- |
| Label       | Cairo **Bold** 13/18, `#191C22`                                                                          |
| Input       | **Height 44**, fill `#FFFFFF`, border 1px `#C1C6D5`, radius 8. Padding 13px horizontal, 13.5px vertical. |
| Placeholder | **Inter** Medium 14, `#6B7280`, `••••••••`                                                               |
| Eye toggle  | Eye-off icon 18.33 × 16.5, **inline-end** side, 12px from the edge. **No lock icon on this screen.**     |

### Requirements box (`439:917`, padding-top 8 around it)

| Property | Value                       |
| -------- | --------------------------- |
| Size     | 382 × 144                   |
| Fill     | `#F2F3FC`                   |
| Border   | 1px `rgba(193,198,213,0.5)` |
| Radius   | 8                           |
| Padding  | 17                          |
| Gap      | 8                           |

| Element         | Spec                                                                                              |
| --------------- | ------------------------------------------------------------------------------------------------- |
| Title `439:919` | `متطلبات كلمة المرور:` Cairo Bold 13/18, `#191C22`                                                |
| List            | Gap 4 between items                                                                               |
| Item            | Row, gap 8, icon 13.33 × 13.33 on the inline-start side then text. Cairo Regular 13/18, `#414753` |

Items, in order:

1. `8 أحرف على الأقل`
2. `حرف كبير واحد على الأقل`
3. `رقم واحد على الأقل`
4. `رمز خاص واحد على الأقل (!@#$%)`

The design draws all four with the same neutral icon. The frame name says "Static for this view, logic would be JS".
The **met state is not designed**. **(derived)**: when a rule is met, its icon becomes a filled check and the text and icon turn `#0B6B4B`.

### Submit (`439:937`, padding-top 16)

| Property | Value                                                |
| -------- | ---------------------------------------------------- |
| Size     | **44** × full (382)                                  |
| Fill     | `#086ED7`                                            |
| Radius   | 8                                                    |
| Shadow   | `0 1px 1px rgba(0,0,0,0.05)`                         |
| Content  | Gap 8: icon `439:939` 13.33 × 13.33 (white) and text |
| Text     | Cairo **Bold 14/20**, white. `تحديث كلمة المرور`     |

## States

| State                                          | Source        | Spec                                                                                                                                 |
| ---------------------------------------------- | ------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Default                                        | Figma         | As above                                                                                                                             |
| Rule met                                       | **(derived)** | See above                                                                                                                            |
| Mismatch, same as current, wrong current, weak | **(derived)** | Field error text, Cairo 13/20, `#DC2626`. Messages in [08-localization-rtl.md](08-localization-rtl.md#validation-and-error-messages) |
| Submitting                                     | **(derived)** | Button disabled with spinner replacing the icon                                                                                      |

## Behaviour

- Reachable only with an admin session where `mustResetPassword` is true. Without a session go to `/admin/login`; if no reset is needed go to `/admin`.
- New password must meet all four rules, differ from the current one, and match the confirmation.
- On success the account is unlocked and the admin goes to `/admin`.
- While the reset is pending, every other admin page redirects here.

## Acceptance checklist

- [ ] Card is 448px wide on the `#F9F9FF` page, no top bar
- [ ] Title is Bold **32/38.4** with −0.64px tracking
- [ ] Inputs are 44px high with Inter dots, an eye on the inline-end and no lock icon
- [ ] Requirements box uses `#F2F3FC` with a half-opacity border and 17px padding
- [ ] Button is 44px high, Bold 14, with a 13.33px icon
- [ ] Subtitle reads `لضمان أمن حسابك`
