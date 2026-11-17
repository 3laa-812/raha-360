# Decisions Log

This document records the architectural and design decisions D1 through D5 for Phase 1 Authentication of Raha 360.

## D1 · Primary Blue: `#086ED7` (Figma), not `#0861D7`

- **Choice:** Use `#086ED7` (Figma measured) on the authentication screens.
- **Reason:** The Figma authentication frames consistently measure `#086ED7` for the primary buttons and brand accents, whereas the initial brief specified `#0861D7`. Figma wins on the visual screens. Product-wide primary token `--primary` remains `#0861D7` for now, while auth screens use `--auth-primary` (ADR-04).
- **Status:** Adopted.

## D2 · Measured Figma Palette Scoped Under `--auth-*`

- **Choice:** Scope all auth-specific colors under CSS variables `--auth-*` and Tailwind `colors.auth.*`.
- **Reason:** The brief defines six base tokens, but the Figma authentication screens utilize approximately 27 distinct shades, fills, and borders. Scoping them cleanly isolates the auth experience without introducing regressions into other product modules.
- **Status:** Adopted.

## D3 · Language and Theme Toggles Removed from Auth Screens

- **Choice:** Remove the top toolbar (`LanguageSwitcher` and `ThemeToggle`) from the auth pages.
- **Reason:** None of the six Figma authentication frames show language or theme switchers. The screens are light-only, dedicated layouts. Localization remains fully functional via URL prefixes (`/ar/...` and `/en/...`). The components are preserved for use in the authenticated app shells.
- **Status:** Adopted.

## D4 · Admin Forgot-Password Reuses Doctor Form in Card Layout

- **Choice:** Admin forgot password reuses `ForgotPasswordForm` rendered inside `CenteredCardLayout kind="adminLogin"`.
- **Reason:** The admin login screen links to `/admin/forgot-password`, but no specific Figma frame exists for this screen. Reusing the doctor form inside an admin card layout delivers functional parity and consistent visuals until design provides a dedicated frame.
- **Status:** Adopted.

## D5 · Empty Hero Pattern Layer

- **Choice:** Ship the doctor login split hero without the abstract pattern overlay.
- **Reason:** The Figma hero layer named "abstract medical pattern" contains no vector or raster artwork. Shipping without an artificial placeholder preserves clean design fidelity with the Figma export.
- **Status:** Adopted.
