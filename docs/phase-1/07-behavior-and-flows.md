# 07 · Behaviour, flows and API

Everything in this file except the screen routes is **not drawn in Figma** and is derived.

## Flows

```
Doctor
  /doctor/login ──success──────────────► /doctor (or ?next)
        │ forgot link
        ▼
  /doctor/forgot-password ──submit──► success state ──back──► /doctor/login

  /doctor/verify?method=phone|email  (UI only in phase 1)

Admin
  /admin/login ──success, must reset──► /admin/reset-password ──success──► /admin
        │                  │
        │                  └ success, no reset ───────────────────────────► /admin (or ?next)
        │ forgot link
        ▼
  /admin/forgot-password  (not in Figma, reuses the doctor form)
```

## Route guards

Two layers, because the real session cookie is opaque:

1. **Middleware** (coarse): is there a session cookie for this app?
   - Protected page without cookie: redirect to that app's login with `?next=<path>`.
   - Login page with cookie: redirect to that app's home.
2. **Server layouts** (fine): ask the backend who the cookie belongs to.
   - Admin with `mustResetPassword`: redirect to `/admin/reset-password` from every admin page.
   - Missing permission: redirect to `/forbidden`.

Public routes: `/doctor/login`, `/doctor/forgot-password`, `/doctor/verify`, `/admin/login`, `/admin/forgot-password`.
`/admin/reset-password` needs an admin session.

`next` is accepted only if it starts with the same app prefix (`/doctor` or `/admin`) and contains no `//`, `\`, or `:`.

## Sessions

| App    | Cookie                | Flags                                                        |
| ------ | --------------------- | ------------------------------------------------------------ |
| Doctor | `raha_doctor_session` | `HttpOnly`, `Secure` in production, `SameSite=Lax`, path `/` |
| Admin  | `raha_admin_session`  | same                                                         |

Separate cookies so a doctor session never grants admin access. Lifetime is decided by the backend (mock: 8 hours).

## Validation

| Field            | Screen                       | Rule                                                                                           | Message key                     |
| ---------------- | ---------------------------- | ---------------------------------------------------------------------------------------------- | ------------------------------- |
| Identifier       | Doctor login                 | Required (email or licence number)                                                             | `required`                      |
| Password         | Doctor login, admin login    | Required, not trimmed                                                                          | `required`                      |
| Email            | Admin login, forgot password | Required, valid email                                                                          | `required`, `email`             |
| Current password | Reset                        | Required                                                                                       | `required`                      |
| New password     | Reset                        | At least 8 characters, 1 uppercase letter, 1 number, 1 special character; differs from current | `passwordRules`, `passwordSame` |
| Confirm          | Reset                        | Equals new password                                                                            | `passwordMismatch`              |
| OTP              | Verify                       | All boxes filled                                                                               | `otpIncomplete`                 |

When to validate **(derived)**: on submit first, then on change after the first failed submit. Show the first error per field.

## API contract

Base: `NEXT_PUBLIC_API_URL`. JSON bodies. Errors are `{ "code": "<machine_code>" }`, never prose.

| Method and path                    | Body                               | Success                                           | Errors                                                                   |
| ---------------------------------- | ---------------------------------- | ------------------------------------------------- | ------------------------------------------------------------------------ |
| `POST /auth/doctor/login`          | `{ identifier, password }`         | 200 `SessionUser`, sets cookie                    | 401 `invalid_credentials`                                                |
| `POST /auth/admin/login`           | `{ email, password }`              | 200 `SessionUser`, sets cookie                    | 401 `invalid_credentials`                                                |
| `POST /auth/{app}/logout`          | none                               | 204, clears cookie                                | none                                                                     |
| `POST /auth/{app}/forgot-password` | `{ email }`                        | **204 always**, whether or not the email exists   | `too_many_attempts`                                                      |
| `POST /auth/admin/reset-password`  | `{ currentPassword, newPassword }` | 200 `SessionUser` with `mustResetPassword: false` | 400 `wrong_current_password`, 400 `weak_password`, 401 `session_expired` |
| `GET /auth/{app}/me`               | none                               | 200 `SessionUser`                                 | 401 `session_expired`                                                    |

OTP endpoints are **not** part of phase 1.

```ts
interface SessionUser {
  id: string;
  type: 'doctor' | 'admin';
  name: string;
  email: string;
  role?: 'super_admin' | 'operations' | 'support' | 'finance'; // admin only
  permissions: string[]; // admin only
  mustResetPassword?: boolean; // admin only
}
```

Security rules: same error for unknown user and wrong password; forgot-password never reveals whether an account exists;
cookies are never readable from JavaScript; no personal data in URLs.

## Mock API (development only)

Until the backend exists, a built-in mock serves the contract above. It is on in development and off in production unless `MOCK_API=true`.

| App                      | Login                               | Password     | Notes      |
| ------------------------ | ----------------------------------- | ------------ | ---------- |
| Doctor                   | `doctor@raha360.com` or `LMD-84729` | `Doctor@123` |            |
| Admin, Super Admin       | `super@raha360.com`                 | `Admin@123`  |            |
| Admin, Operations        | `ops@raha360.com`                   | `Admin@123`  |            |
| Admin, Technical Support | `support@raha360.com`               | `Admin@123`  |            |
| Admin, Finance           | `finance@raha360.com`               | `Admin@123`  |            |
| Admin, first login       | `new@raha360.com`                   | `Temp@123`   | Must reset |

The mock cookie is unsigned JSON for development. Delete the mock when the real backend is wired.

## Admin access after login

| Role              | Menu                                                                                        |
| ----------------- | ------------------------------------------------------------------------------------------- |
| Super Admin       | Overview, Doctors, Patients, Finance, Team & permissions (Nurses is hidden until its phase) |
| Operations        | Overview, Doctors                                                                           |
| Technical Support | Overview, Patients                                                                          |
| Finance           | Overview, Finance                                                                           |

This is the "RBAC Sidebar Architecture" frame, the source of truth for the menu.

## Out of scope for phase 1

OTP sending and verification, social login, "remember me" (not drawn), the dashboards behind login
(temporary placeholder pages stand in), the doctor application flow, the terms page.
