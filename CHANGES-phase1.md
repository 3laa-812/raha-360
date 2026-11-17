# Phase 1: authentication

Drop these files over the phase 0 project (same paths), then:

```bash
npm install            # adds react-hook-form, @hookform/resolvers, server-only
cp .env.example .env.local
npm run dev
```

## Test accounts (mock API, `MOCK_API=true`)

| App                      | Login                               | Password     | Notes                        |
| ------------------------ | ----------------------------------- | ------------ | ---------------------------- |
| Doctor                   | `doctor@raha360.com` or `LMD-84729` | `Doctor@123` |                              |
| Admin, Super Admin       | `super@raha360.com`                 | `Admin@123`  |                              |
| Admin, Operations        | `ops@raha360.com`                   | `Admin@123`  |                              |
| Admin, Technical Support | `support@raha360.com`               | `Admin@123`  |                              |
| Admin, Finance           | `finance@raha360.com`               | `Admin@123`  |                              |
| Admin, first login       | `new@raha360.com`                   | `Temp@123`   | forced to set a new password |

## Routes added

| Route                                | Screen                                                              |
| ------------------------------------ | ------------------------------------------------------------------- |
| `/doctor/login`                      | Doctor login                                                        |
| `/doctor/forgot-password`            | Forgot password (with "email sent" state)                           |
| `/doctor/verify?method=phone\|email` | OTP, UI only (phone 4 digits, email 5)                              |
| `/admin/login`                       | Admin login                                                         |
| `/admin/forgot-password`             | Not in the design (admin login links to it); reuses the doctor form |
| `/admin/reset-password`              | Forced first-login reset                                            |
| `/forbidden`                         | 403 page                                                            |
| `/doctor`, `/admin`                  | Temporary placeholders (real dashboards come later)                 |

## How access works

1. `src/middleware.ts` checks only that a session cookie exists (separate cookies for doctor and admin) and sends visitors to login with `?next=`.
2. The app layouts call `requireDoctor()` / `requireAdmin(permission?)` (`src/lib/auth/session.ts`), which ask who the cookie belongs to. Admins who still must reset their password are sent to `/admin/reset-password`; missing permission goes to `/forbidden`.
3. Client code uses `useSession()`, `useCan()` and `<Can permission="...">`. `visibleNav()` filters the sidebar by permission and feature flag.

## Replacing the mock with the real backend

- Delete `src/app/api/auth/**` and `src/lib/auth/mock*.ts`; set `MOCK_API=false`.
- Point `NEXT_PUBLIC_API_URL` and `API_INTERNAL_URL` at the backend. It must set the session cookie (httpOnly, secure) and expose `GET /auth/{doctor|admin}/me`.
- The mock cookie is unsigned JSON and is for development only. It is off by default in production builds.
- Error responses must look like `{ "code": "invalid_credentials" }`. Codes map to translated text in `messages/*/errors.json`.
