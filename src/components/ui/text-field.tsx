import { cva } from 'class-variance-authority';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/utils/cn';

// One variant per Figma screen (see docs/phase-1/06-shared-components.md).
const field = cva(
  'w-full rounded-lg border text-start outline-none transition-colors placeholder:text-auth-placeholder focus-visible:ring-1 disabled:opacity-60',
  {
    variants: {
      variant: {
        doctorFilled:
          'h-12 border-auth-border-doctor bg-auth-bg-login py-[11px] text-sm focus-visible:border-auth-primary focus-visible:ring-auth-primary/40',
        doctorOutline:
          'h-12 border-auth-border-doctor bg-white dark:bg-surface py-[11px] text-sm placeholder:text-auth-placeholder-light focus-visible:border-auth-primary focus-visible:ring-auth-primary/40',
        admin:
          'h-[42px] border-auth-border-admin bg-white dark:bg-surface py-1.5 text-base focus-visible:border-auth-accent focus-visible:ring-auth-accent/40',
        reset:
          'h-11 border-auth-border-admin bg-white dark:bg-surface py-[13.5px] font-numeral text-sm font-medium focus-visible:border-auth-primary focus-visible:ring-auth-primary/40',
      },
      invalid: {
        true: 'border-red-600 focus-visible:border-red-600 focus-visible:ring-red-600/30',
        false: '',
      },
    },
    defaultVariants: { variant: 'doctorFilled', invalid: false },
  },
);

type Variant = 'doctorFilled' | 'doctorOutline' | 'admin' | 'reset';

// Padding on the side that has no icon, per Figma. The icon side is always 41px.
const PLAIN_PAD: Record<Variant, { ps: string; pe: string }> = {
  doctorFilled: { ps: 'ps-[17px]', pe: 'pe-[17px]' },
  doctorOutline: { ps: 'ps-[13px]', pe: 'pe-[13px]' },
  admin: { ps: 'ps-[13px]', pe: 'pe-[13px]' },
  reset: { ps: 'ps-[13px]', pe: 'pe-[13px]' },
};

export interface TextFieldProps extends ComponentProps<'input'> {
  variant?: Variant;
  invalid?: boolean;
  leading?: ReactNode; // icon at the inline-start side, 12px from the edge
  trailing?: ReactNode; // action at the inline-end side (eye toggle), 12px from the edge
}

export function TextField({
  variant = 'doctorFilled',
  invalid,
  leading,
  trailing,
  className,
  ...props
}: TextFieldProps) {
  const pad = PLAIN_PAD[variant];
  return (
    <div className="relative">
      <input
        aria-invalid={invalid || undefined}
        className={cn(
          field({ variant, invalid: !!invalid }),
          leading ? 'ps-[41px]' : pad.ps,
          trailing ? 'pe-[41px]' : pad.pe,
          className,
        )}
        {...props}
      />
      {leading && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 start-3 flex items-center text-auth-placeholder"
        >
          {leading}
        </span>
      )}
      {trailing && <span className="absolute inset-y-0 end-3 flex items-center">{trailing}</span>}
    </div>
  );
}
