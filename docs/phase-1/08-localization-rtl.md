# 08 · Localization and RTL

Arabic is the default and the only language drawn in Figma. Every Arabic string below is copied
from the frame text. English strings are **proposals**.

## Strings

### Doctor login (`405:1551`)

| Key                      | Arabic (Figma)                                                                                  | English (proposed)                                                                                                        |
| ------------------------ | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `brand`                  | `Raha 360` (Latin, also on the Arabic page)                                                     | Raha 360                                                                                                                  |
| `hero.title`             | بوابة الأطباء — راحة 360                                                                        | Doctors' portal — Raha 360                                                                                                |
| `hero.text`              | إدارة عياداتك ومرضاك في مكان واحد. وصول سريع وآمن إلى سجلات المرضى والمواعيد والتقارير المالية. | Manage your clinic and patients in one place. Fast, secure access to patient records, appointments and financial reports. |
| `title`                  | تسجيل الدخول                                                                                    | Log in                                                                                                                    |
| `subtitle`               | أدخل بياناتك للوصول إلى لوحة التحكم                                                             | Enter your details to access your dashboard                                                                               |
| `identifier.label`       | البريد الإلكتروني أو رقم الرخصة                                                                 | Email or licence number                                                                                                   |
| `identifier.placeholder` | name@example.com                                                                                | name@example.com                                                                                                          |
| `password.label`         | كلمة المرور                                                                                     | Password                                                                                                                  |
| `password.placeholder`   | ••••••••                                                                                        | ••••••••                                                                                                                  |
| `forgot`                 | هل نسيت كلمة المرور؟                                                                            | Forgot your password?                                                                                                     |
| `submit`                 | تسجيل الدخول                                                                                    | Log in                                                                                                                    |
| `footer.noAccount`       | ليس لديك حساب؟                                                                                  | Don't have an account?                                                                                                    |
| `footer.contact`         | تواصل مع فريق راحة 360 للتسجيل                                                                  | Contact the Raha 360 team to sign up                                                                                      |
| `footer.copyright`       | © 2024 راحة 360. جميع الحقوق محفوظة.                                                            | © 2024 Raha 360. All rights reserved.                                                                                     |
| `footer.terms`           | الشروط والأحكام                                                                                 | Terms and conditions                                                                                                      |

### Doctor forgot password (`405:1513`)

| Key                         | Arabic (Figma)                                                                            | English (proposed)                                                                                            |
| --------------------------- | ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `back`                      | العودة لتسجيل الدخول                                                                      | Back to log in                                                                                                |
| `title`                     | استعادة كلمة المرور                                                                       | Reset your password                                                                                           |
| `subtitle`                  | أدخل بريدك الإلكتروني وسنرسل لك رابط إعادة التعيين                                        | Enter your email and we'll send you a reset link                                                              |
| `email.label`               | البريد الإلكتروني                                                                         | Email                                                                                                         |
| `email.placeholder`         | example@clinic.com                                                                        | example@clinic.com                                                                                            |
| `submit`                    | إرسال رابط الاستعادة                                                                      | Send reset link                                                                                               |
| `panel.title`               | إدارة طبية متقدمة                                                                         | Advanced clinical management                                                                                  |
| `panel.text`                | نظام متكامل لتنظيم مواعيدك، سجلات المرضى، واستشاراتك بكل سهولة وأمان.                     | An integrated system to organise your appointments, patient records and consultations with ease and security. |
| `success.title` _(derived)_ | تحقق من بريدك الإلكتروني                                                                  | Check your email                                                                                              |
| `success.text` _(derived)_  | إذا كان هناك حساب مرتبط بالبريد {email}، فقد أرسلنا إليه رابطًا لإعادة تعيين كلمة المرور. | If an account exists for {email}, we've sent a link to reset your password.                                   |

### OTP (`405:1612`, `405:1638`)

| Key                                    | Arabic (Figma)                                                                                                     | English (proposed)             |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------ | ------------------------------ |
| `phone.title`                          | تأكيد رقم الهاتف                                                                                                   | Confirm your phone number      |
| `email.title`                          | تأكيد البريد الالكتروني                                                                                            | Confirm your email             |
| `sentTo`                               | تم إرسال رمز التحقق إلى                                                                                            | We sent a verification code to |
| `phone.value`                          | `[+20 1** *** **90]` in the frame, rendered scrambled by bidi (see [03](03-doctor-otp.md)); use `+20 1** *** **90` | +20 1** *** **90               |
| `email.value`                          | example@clinic.com                                                                                                 | example@clinic.com             |
| `didntGet`                             | لم يصلك الرمز؟                                                                                                     | Didn't get the code?           |
| `resend`                               | إعادة الإرسال                                                                                                      | Resend                         |
| `timer`                                | 00:30                                                                                                              | 00:30                          |
| `next`                                 | التالي                                                                                                             | Next                           |
| `codeLabel` _(derived, accessibility)_ | رمز التحقق                                                                                                         | Verification code              |

### Admin login (`439:51`)

| Key                 | Arabic (Figma)                              | English (proposed)                              |
| ------------------- | ------------------------------------------- | ----------------------------------------------- |
| `title`             | لوحة تحكم راحة 360                          | Raha 360 control panel                          |
| `badge`             | للاستخدام الداخلي فقط                       | Internal use only                               |
| `email.label`       | البريد الإلكتروني                           | Email                                           |
| `email.placeholder` | name@raha360.com                            | name@raha360.com                                |
| `password.label`    | كلمة المرور                                 | Password                                        |
| `forgot`            | هل نسيت كلمة المرور؟                        | Forgot your password?                           |
| `submit`            | تسجيل الدخول                                | Log in                                          |
| `footer`            | بيانات الدخول تُمنح فقط من قبل فريق الإدارة | Login details are issued by the admin team only |

### Admin password reset (`439:875`)

| Key             | Arabic (Figma)                                                      | English (proposed)                                                                  |
| --------------- | ------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| `title`         | تعيين كلمة مرور جديدة                                               | Set a new password                                                                  |
| `subtitle`      | يجب تغيير كلمة المرور عند تسجيل الدخول للمرة الأولى لضمان أمن حسابك | You must change your password the first time you log in to keep your account secure |
| `current`       | كلمة المرور الحالية (المؤقتة)                                       | Current (temporary) password                                                        |
| `new`           | كلمة المرور الجديدة                                                 | New password                                                                        |
| `confirm`       | تأكيد كلمة المرور الجديدة                                           | Confirm new password                                                                |
| `rules.title`   | متطلبات كلمة المرور:                                                | Password requirements:                                                              |
| `rules.length`  | 8 أحرف على الأقل                                                    | At least 8 characters                                                               |
| `rules.upper`   | حرف كبير واحد على الأقل                                             | At least one uppercase letter                                                       |
| `rules.number`  | رقم واحد على الأقل                                                  | At least one number                                                                 |
| `rules.special` | رمز خاص واحد على الأقل (!@#$%)                                      | At least one special character (!@#$%)                                              |
| `submit`        | تحديث كلمة المرور                                                   | Update password                                                                     |

### Validation and error messages

All **(derived)**, not in Figma.

| Key                      | Arabic                                      | English                                          |
| ------------------------ | ------------------------------------------- | ------------------------------------------------ |
| `required`               | هذا الحقل مطلوب                             | This field is required                           |
| `email`                  | أدخل بريدًا إلكترونيًا صحيحًا               | Enter a valid email address                      |
| `passwordRules`          | استخدم كلمة مرور تستوفي كل المتطلبات        | Use a password that meets all the requirements   |
| `passwordMismatch`       | كلمتا المرور غير متطابقتين                  | Passwords don't match                            |
| `passwordSame`           | اختر كلمة مرور مختلفة عن الحالية            | Choose a password different from the current one |
| `otpIncomplete`          | أدخل الرمز كاملًا                           | Enter the full code                              |
| `invalid_credentials`    | البريد الإلكتروني أو كلمة المرور غير صحيحة. | Incorrect email or password.                     |
| `wrong_current_password` | كلمة المرور الحالية غير صحيحة.              | The current password is incorrect.               |
| `weak_password`          | كلمة المرور الجديدة لا تستوفي المتطلبات.    | The new password doesn't meet the requirements.  |
| `session_expired`        | انتهت جلستك. سجّل الدخول مرة أخرى.          | Your session has expired. Log in again.          |
| `too_many_attempts`      | محاولات كثيرة. حاول لاحقًا.                 | Too many attempts. Try again later.              |
| `generic`                | حدث خطأ ما. حاول مرة أخرى.                  | Something went wrong. Try again.                 |

Spelling to keep exactly as the design has it: `الالكتروني` (no hamza) in the OTP email title,
`الإلكتروني` (with hamza) everywhere else, and `أمن` (not `أمان`) in the reset subtitle.

## RTL rules

- `<html lang dir>` is set per locale. Use **logical** properties only (`start` and `end`, `ms-`, `me-`, `ps-`, `pe-`), never `left` and `right`.
- The Figma frames are Arabic, so "right" in the frame means **inline-start**. All positions in this spec use start and end.
- Arabic layout: form panel on the right, brand or illustration panel on the left. English mirrors.
- Always left-to-right, even on the Arabic page: OTP boxes, email addresses, phone numbers, licence numbers, the timer, and the password dots. Wrap them in `dir="ltr"` or `<bdi>`.
- Numbers use **Western digits** (0 to 9) in both languages. The design shows Western digits.
- Direction-bearing icons: the back-link arrow points right in Arabic (towards the start). The button arrow is drawn pointing right in Arabic too. Keep them as drawn and confirm with design whether the button arrow should mirror.
- The English layout and the mirrored arrow behaviour are **proposals**, not drawn.

## Icons

Export the original SVGs from Figma (`download_assets` on the node) instead of substituting a library set.

| Screen       | Node       | Glyph                                           | Size          |
| ------------ | ---------- | ----------------------------------------------- | ------------- |
| Doctor login | `405:1560` | Medical briefcase (brand), white                | 30            |
|              | `405:1582` | User                                            | 13.33         |
|              | `405:1595` | Lock                                            | 13.33 × 17.5  |
|              | `405:1597` | Eye-off                                         | 18.33 × 16.5  |
|              | `405:1601` | Arrow                                           | 16            |
| Forgot       | `405:1519` | Arrow (back)                                    | 16            |
|              | `405:1535` | Mail                                            | 20 × 16       |
|              | `405:1544` | Medical briefcase, `#086ED7`                    | 33.33         |
|              | `405:1540` | Background image (not an icon)                  | n/a           |
| OTP phone    | `405:1616` | Smartphone, `#086ED7`                           | 18.75 × 27.5  |
| OTP email    | `405:1642` | Smartphone, `#086ED7`                           | 18.75 × 27.5  |
| Admin login  | `439:57`   | Shield with person                              | 18.67 × 23.33 |
|              | `439:73`   | Mail                                            | 16.67 × 13.33 |
|              | `439:82`   | Lock                                            | 13.33 × 17.5  |
|              | `439:84`   | Eye-off                                         | 18.33 × 16.5  |
|              | `439:92`   | Arrow                                           | 12            |
|              | `439:99`   | Info                                            | 11.67         |
| Reset        | `439:880`  | Lock with reset arrow, `#086ED7`                | 26.67         |
|              | `439:894`  | Eye-off                                         | 18.33 × 16.5  |
|              | `439:923`  | Requirement icon (same glyph on all four items) | 13.33         |
|              | `439:939`  | Button icon                                     | 13.33         |
