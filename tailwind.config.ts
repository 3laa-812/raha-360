import type { Config } from 'tailwindcss';

const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  darkMode: 'class',
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: token('canvas'),
        surface: token('surface'),
        muted: token('muted'),
        border: token('border'),
        foreground: {
          DEFAULT: token('foreground'),
          secondary: token('foreground-secondary'),
          muted: token('foreground-muted'),
        },
        primary: {
          DEFAULT: token('primary'),
          foreground: token('primary-foreground'),
          hover: token('primary-hover'),
          soft: token('primary-soft'),
          deep: token('primary-deep'),
          text: token('primary-text'),
        },
        auth: {
          primary: {
            DEFAULT: token('auth-primary'),
            hover: token('auth-primary-hover'),
            deep: token('auth-primary-deep'),
          },
          accent: token('auth-accent'),
          'logo-bg': token('auth-logo-bg'),
          'badge-bg': token('auth-badge-bg'),
          'badge-text': token('auth-badge-text'),
          'heading-doctor': token('auth-heading-doctor'),
          'heading-admin': token('auth-heading-admin'),
          label: token('auth-label'),
          secondary: token('auth-secondary'),
          placeholder: {
            DEFAULT: token('auth-placeholder'),
            light: token('auth-placeholder-light'),
          },
          footer: token('auth-footer'),
          'bg-login': token('auth-bg-login'),
          'bg-otp': token('auth-bg-otp'),
          'bg-forgot-panel': token('auth-bg-forgot-panel'),
          'bg-admin': token('auth-bg-admin'),
          'bg-reset': token('auth-bg-reset'),
          'border-doctor': token('auth-border-doctor'),
          'border-admin': token('auth-border-admin'),
        },
        success: { DEFAULT: token('success'), soft: token('success-soft') },
        warning: { DEFAULT: token('warning'), soft: token('warning-soft') },
        danger: { DEFAULT: token('danger'), soft: token('danger-soft') },
      },
      borderRadius: {
        sm: 'calc(var(--radius) - 2px)',
        DEFAULT: 'var(--radius)',
        md: 'var(--radius)',
        lg: 'calc(var(--radius) + 4px)',
        xl: 'calc(var(--radius) + 8px)',
      },
      fontFamily: {
        numeral: ['"Inter Variable"', 'system-ui', 'sans-serif'],
        sans: [
          '"Cairo Variable"',
          'system-ui',
          '-apple-system',
          '"Segoe UI"',
          'Tahoma',
          'sans-serif',
        ],
      },
      boxShadow: {
        card: '0 1px 2px rgb(16 16 16 / 0.04), 0 1px 3px rgb(16 16 16 / 0.06)',
        overlay: '0 12px 32px rgb(16 16 16 / 0.16)',
      },
    },
  },
  plugins: [],
};

export default config;
