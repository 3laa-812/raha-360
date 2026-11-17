import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/utils/cn';

export interface InputProps extends ComponentProps<'input'> {
  invalid?: boolean;
  icon?: ReactNode; // leading icon: shown at the start of the field (right in RTL, left in LTR)
}

export function Input({ className, invalid, icon, ...props }: InputProps) {
  return (
    <div className="relative">
      <input
        aria-invalid={invalid || undefined}
        className={cn(
          'h-11 w-full rounded-md border bg-surface px-3 text-sm text-foreground transition-colors focus-visible:border-primary focus-visible:ring-1 focus-visible:ring-offset-0 disabled:opacity-60',
          invalid ? 'border-danger' : 'border-border',
          icon && 'ps-10',
          className,
        )}
        {...props}
      />
      {icon && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 start-3 flex items-center text-foreground-muted"
        >
          {icon}
        </span>
      )}
    </div>
  );
}
