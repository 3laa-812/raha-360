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
