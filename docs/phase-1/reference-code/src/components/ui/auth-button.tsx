import { cva, type VariantProps } from 'class-variance-authority';
import { Loader2 } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/utils/cn';

// One variant per Figma screen. Fill, radius and text colour are shared.
const button = cva(
  'inline-flex w-full items-center justify-center gap-2 rounded-lg bg-auth-primary text-white transition-colors hover:bg-auth-primary-hover disabled:opacity-60',
  {
    variants: {
      variant: {
        login: 'h-12 text-lg font-semibold shadow-[0_1px_1px_rgba(0,0,0,0.05)]',
        forgot: 'h-12 text-lg font-semibold shadow-[0_2px_6px_rgba(0,0,0,0.06)]',
        otp: 'h-12 px-6 text-lg font-semibold',
        admin: 'h-12 text-lg font-semibold leading-[25.2px]',
        reset: 'h-11 text-sm font-bold shadow-[0_1px_1px_rgba(0,0,0,0.05)]',
      },
    },
    defaultVariants: { variant: 'login' },
  },
);

export interface AuthButtonProps extends ComponentProps<'button'>, VariantProps<typeof button> {
  icon?: ReactNode; // after the text; the spinner replaces it while pending
  pending?: boolean;
}

export function AuthButton({
  variant,
  icon,
  pending,
  children,
  className,
  type = 'submit',
  ...props
}: AuthButtonProps) {
  return (
    <button
      type={type}
      disabled={pending || props.disabled}
      aria-busy={pending || undefined}
      className={cn(button({ variant }), className)}
      {...props}
    >
      {children}
      {pending ? <Loader2 aria-hidden className="size-4 animate-spin" /> : icon}
    </button>
  );
}
